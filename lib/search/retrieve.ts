import "server-only";
import { z } from "zod";
import { sanityFetch } from "../../sanity/lib/fetch.ts";
import { urlFor } from "../../sanity/lib/image.ts";
import { MAX_KEYWORDS, specificity } from "./keywords.ts";
import { cardSchema, type SearchCard } from "./contracts.ts";
import { youtubeId } from "./youtube.ts";

const match = (field: string) => `(${Array.from({ length: MAX_KEYWORDS }, (_, i) => `${field} match $w${i}`).join(" || ")})`;
const lessonMatch = `${match("title")} || ${match("pt::text(notes)")}`;
export const patternParams = (words: string[]) => Object.fromEntries(
  Array.from({ length: MAX_KEYWORDS }, (_, i) => [`w${i}`, words[i] ? `${words[i]}*` : null]),
);

export const momentQuery = `*[_type == "video" && (${match("chapters[].label")} || ${match("chunks[].text")})]{
  url,
  "moments": select(
    count(chapters[${match("label")}]) > 0 =>
      (chapters[${match("label")}] | order(startSeconds asc))[0...6]{startSeconds, "text": label},
    (chunks[${match("text")}] | order(startSeconds asc))[0...6]{startSeconds, text}
  )
}`;

const lessonQuery = `*[_type == "lesson" && (${lessonMatch} || videoUrl in $videoUrls)]{
    _id, title, "slug": slug.current, videoUrl, poster, durationSeconds, keyPoints,
    "topic": select(${lessonMatch} => pt::text(notes), null)
}`;
const courseQuery = `*[_type == "course" && array::intersects(modules[].lessons[]._ref, $lessonIds)]{
    title, "slug": slug.current, coverImage, modules[]{title, "lessonIds": lessons[]._ref}
}`;

const momentRecord = z.object({
  url: z.string(),
  moments: z.array(z.object({ startSeconds: z.number().int().nonnegative(), text: z.string().max(400) })).nullable(),
});
const imageRecord = z.object({ asset: z.object({ _ref: z.string() }) }).nullable().optional();
const lessonRecord = z.object({
  _id: z.string(), title: z.string(), slug: z.string(), videoUrl: z.string(),
  poster: imageRecord, durationSeconds: z.number().int().positive().nullable(),
  keyPoints: z.array(z.string()).nullable(), topic: z.string().nullable(),
});
const courseRecord = z.object({
  title: z.string(), slug: z.string(), coverImage: imageRecord,
  modules: z.array(z.object({ title: z.string(), lessonIds: z.array(z.string()).nullable() })).nullable(),
});

function validRows<T>(schema: z.ZodType<T>, input: unknown): T[] {
  if (!Array.isArray(input)) throw new Error("Invalid search records");
  return input.flatMap(row => {
    const parsed = schema.safeParse(row);
    return parsed.success ? [parsed.data] : [];
  });
}

function imageUrl(image: z.infer<typeof imageRecord>, width: number, height: number) {
  try {
    return image?.asset ? urlFor(image).width(width).height(height).fit("crop").url() : null;
  } catch {
    return null;
  }
}

function excerpt(value: string) {
  const text = value.replace(/\s+/g, " ").trim();
  return text.length > 215 ? `${text.slice(0, 212).trimEnd()}…` : text;
}

export type Ranked = { card: SearchCard; score: number };

export async function retrieve(words: string[], signal = AbortSignal.timeout(7000)): Promise<Ranked[]> {
  if (!words.length) return [];
  const patterns = patternParams(words);
  const rawMoments = await sanityFetch({ query: momentQuery, params: patterns, types: ["video"], signal });
  const byVideo = new Map<string, NonNullable<z.infer<typeof momentRecord>["moments"]>>();
  for (const { url, moments } of validRows(momentRecord, rawMoments)) {
    const id = youtubeId(url);
    if (id && moments?.length && !byVideo.has(id)) byVideo.set(id, moments);
  }
  const videoUrls = [...byVideo.keys()].flatMap(id => [
    `https://www.youtube.com/watch?v=${id}`, `https://youtube.com/watch?v=${id}`,
    `https://m.youtube.com/watch?v=${id}`, `https://youtu.be/${id}`,
  ]);
  const lessons = await sanityFetch({
    query: lessonQuery, params: { ...patterns, videoUrls },
    types: ["lesson", "video"],
    signal,
  });
  const byId = new Map(validRows(lessonRecord, lessons).map(lesson => [lesson._id, lesson]));
  if (!byId.size) return [];
  const courses = await sanityFetch({
    query: courseQuery, params: { lessonIds: [...byId.keys()] }, types: ["course", "lesson"], signal,
  });
  const ranked: Ranked[] = [];
  for (const course of validRows(courseRecord, courses)) {
    const icon = imageUrl(course.coverImage, 64, 64);
    for (const [moduleIndex, module] of (course.modules ?? []).entries()) {
      for (const [lessonIndex, lessonId] of (module.lessonIds ?? []).entries()) {
        const lesson = byId.get(lessonId);
        if (!lesson) continue;
        const base = {
          title: lesson.title, lessonSlug: lesson.slug,
          course: { slug: course.slug, title: course.title, icon },
          moduleTitle: module.title, moduleNumber: moduleIndex + 1, lessonNumber: lessonIndex + 1,
          keyPoints: lesson.keyPoints ?? [], thumbnail: imageUrl(lesson.poster, 480, 270),
          durationSeconds: lesson.durationSeconds,
        };
        const add = (kind: SearchCard["kind"], description: string, score: number, startSeconds: number | null, title = base.title) => {
          const parsed = cardSchema.safeParse({
            ...base, title, id: `${course.slug}:${lesson.slug}:${kind}`, kind, description, startSeconds,
          });
          if (parsed.success) ranked.push({ card: parsed.data, score });
        };
        if (lesson.topic !== null) {
          const paragraphs = lesson.topic.split(/\n+/).filter(Boolean);
          paragraphs.sort((a, b) => specificity(words, "", b) - specificity(words, "", a));
          add("lesson", excerpt(paragraphs[0] ?? lesson.keyPoints?.[0] ?? ""), specificity(words, lesson.title, lesson.topic), null);
        }
        const id = youtubeId(lesson.videoUrl);
        const moments = id ? byVideo.get(id) : undefined;
        const best = moments?.filter(point => lesson.durationSeconds !== null && point.startSeconds < lesson.durationSeconds)
          .sort((a, b) => specificity(words, b.text) - specificity(words, a.text) || a.startSeconds - b.startSeconds)[0];
        if (best) add("video", excerpt(best.text), specificity(words, best.text) + 1, best.startSeconds);
      }
    }
  }
  return ranked;
}
