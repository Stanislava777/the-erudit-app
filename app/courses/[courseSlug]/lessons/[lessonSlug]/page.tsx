import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { HomeAuthControls } from "@/components/home/home-auth-controls";
import { HomeHeader } from "@/components/home/home-header";
import { formatSeconds, lessonHref } from "@/lib/search/contracts";
import { embedUrl } from "@/lib/search/youtube";
import { getCourse, getLesson } from "@/sanity/lib/content";
import home from "@/app/home.module.css";
import styles from "./lesson.module.css";

type Props = PageProps<"/courses/[courseSlug]/lessons/[lessonSlug]">;
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function safeResource(href: string | null | undefined) {
  try { return href && new URL(href).protocol === "https:" ? href : null; } catch { return null; }
}

async function Lesson({ params, searchParams }: Props) {
  const [{ courseSlug, lessonSlug }, { start }] = await Promise.all([params, searchParams]);
  if (!slug.test(courseSlug) || !slug.test(lessonSlug)) notFound();
  const [course, lesson] = await Promise.all([getCourse(courseSlug), getLesson(lessonSlug, courseSlug)]);
  if (!course || !lesson?.module) notFound();
  const position = lesson.module;
  const player = lesson.videoUrl ? embedUrl(lesson.videoUrl, start, lesson.durationSeconds) : null;
  const allLessons = course.modules.flatMap(module => module.lessons.flatMap(({ lesson }) => lesson?.slug ? [lesson] : []));
  const current = allLessons.findIndex(item => item.slug === lessonSlug);
  const previous = allLessons[current - 1];
  const next = allLessons[current + 1];

  return <main className={styles.main}>
    <aside className={styles.sidebar} aria-label="Course curriculum">
      <Link href="/courses"><ArrowLeft size={17} aria-hidden="true"/> All courses</Link>
      <h2>{course.title}</h2>
      {course.modules.map(module => <details key={module._key} open={module.moduleNumber === position.moduleNumber}>
        <summary>{module.moduleNumber}. {module.title}</summary>
        <ul>{module.lessons.map(({ _key, lesson }) => lesson?.slug && <li key={_key}>
          <Link aria-current={lesson.slug === lessonSlug ? "page" : undefined} href={lessonHref(courseSlug, lesson.slug)}>{lesson.title}</Link>
        </li>)}</ul>
      </details>)}
    </aside>
    <article className={styles.article}>
      <p className={styles.crumb}><Link className="hover:underline" href={`/courses/${encodeURIComponent(courseSlug)}`}>{course.title}</Link> / {position.title}</p>
      <span className={styles.label}>Lesson {position.moduleNumber}.{position.lessonNumber}</span>
      <h1>{lesson.title}</h1>
      {lesson.durationSeconds !== null && <p className={styles.crumb}>Duration: {formatSeconds(lesson.durationSeconds)}</p>}
      {player ? <iframe key={player} src={player} className={styles.player} title={`Video: ${lesson.title}`}
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
        : <p className={styles.unavailable}>This video is not available in the embedded player.</p>}
      <section className={styles.content} aria-labelledby="lesson-content">
        <h2 id="lesson-content">Lesson Content</h2>
        {lesson.notes?.length ? <div className={styles.notes}><PortableText value={lesson.notes} components={{ marks: {
          link: ({ value, children }) => {
            const href = safeResource(value?.href);
            return href ? <a href={href}>{children}</a> : <>{children}</>;
          },
        } }}/></div> : null}
        {!!lesson.keyPoints?.length && <><h3>In this lesson you will:</h3><ul className={styles.points}>
          {lesson.keyPoints.map((point, index) => <li key={`${index}:${point}`}><CheckCircle2 size={17} aria-hidden="true"/>{point}</li>)}
        </ul></>}
        {lesson.proTip && <div className={styles.tip}><h3>Pro Tip</h3><p>{lesson.proTip}</p></div>}
        {!!lesson.resources?.length && <><h3>Resources</h3><ul className={styles.resources}>{lesson.resources.map(resource => {
          const href = safeResource(resource.url);
          return href ? <li key={resource._key}><a href={href}>{resource.title}</a><p>{resource.description}</p></li> : null;
        })}</ul></>}
      </section>
      <nav className={styles.pager} aria-label="Lesson navigation">
        {previous?.slug && <Link href={lessonHref(courseSlug, previous.slug)}><ArrowLeft size={17} aria-hidden="true"/> Previous lesson</Link>}
        {next?.slug && <Link href={lessonHref(courseSlug, next.slug)}>Next lesson <ArrowRight size={17} aria-hidden="true"/></Link>}
      </nav>
    </article>
  </main>;
}

export default function LessonPage(props: Props) {
  return <div className={home.canvas}><div className={home.frame}>
    <HomeHeader authControls={<HomeAuthControls/>}/>
    <Suspense fallback={<p className="p-8" role="status">Loading lesson…</p>}><Lesson {...props}/></Suspense>
  </div></div>;
}
