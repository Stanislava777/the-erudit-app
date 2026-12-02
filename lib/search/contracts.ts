import { z } from "zod";

export const querySchema = z.string().trim().min(1).max(160);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const timestamp = z.number().int().nonnegative();

export const cardSchema = z.object({
  id: z.string(),
  kind: z.enum(["lesson", "video"]),
  title: z.string(),
  lessonSlug: slug,
  course: z.object({ slug, title: z.string(), icon: z.string().url().nullable() }),
  moduleTitle: z.string(),
  moduleNumber: z.number().int().positive(),
  lessonNumber: z.number().int().positive(),
  description: z.string(),
  keyPoints: z.array(z.string()),
  thumbnail: z.string().url().nullable(),
  durationSeconds: timestamp.nullable(),
  startSeconds: timestamp.nullable(),
});

export const searchEvent = z.discriminatedUnion("type", [
  z.object({ type: z.literal("results"), cards: z.array(cardSchema) }),
  z.object({ type: z.literal("done") }),
  z.object({ type: z.literal("error") }),
]);

export type SearchCard = z.infer<typeof cardSchema>;

export function lessonHref(course: string, lesson: string, start?: number | null) {
  const path = `/courses/${encodeURIComponent(course)}/lessons/${encodeURIComponent(lesson)}`;
  return start == null ? path : `${path}?start=${start}`;
}

export function formatSeconds(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor(seconds / 60) % 60;
  const s = String(seconds % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}
