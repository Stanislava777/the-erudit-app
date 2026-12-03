import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight, BookOpen, Box, ChartNoAxesColumnIncreasing, ChevronDown, ChevronRight,
  Clock3, Cloud, Code, Database, File, Gauge, Layers, ListChecks, Route, Users,
} from "lucide-react";
import { HomeAuthControls } from "@/components/home/home-auth-controls";
import { HomeHeader } from "@/components/home/home-header";
import { lessonHref } from "@/lib/search/contracts";
import { getCourse } from "@/sanity/lib/content";
import { urlFor } from "@/sanity/lib/image";
import home from "@/app/home.module.css";
import { CourseBookmark, MoreModules } from "./course-controls";
import styles from "./course.module.css";

type Props = PageProps<"/courses/[courseSlug]">;
type Course = NonNullable<Awaited<ReturnType<typeof getCourse>>>;
type Module = Course["modules"][number];

const initialModuleCount = 6;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const outcomeIcons = new Map([
  ["layers", Layers], ["database", Database], ["gauge", Gauge], ["cloud", Cloud],
  ["route", Route], ["box", Box], ["code", Code], ["check", ListChecks],
]);
const compactCount = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function formatDuration(seconds: number) {
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return hours ? `${hours}h${remainder ? ` ${remainder}m` : ""}` : `${minutes}m`;
}

function totalDuration(lessons: Module["lessons"]) {
  if (!lessons.length) return null;
  let seconds = 0;
  for (const { lesson } of lessons) {
    const duration = lesson?.durationSeconds;
    if (duration == null || !Number.isFinite(duration) || duration <= 0) return null;
    seconds += duration;
  }
  return formatDuration(seconds);
}

function LearningLink({ href }: { href: string }) {
  return <Link className={`${styles.action} ${styles.primary}`} href={href}>
    Start Learning <ArrowRight size={20} aria-hidden="true"/>
  </Link>;
}

function ModuleRow({ module, courseSlug }: { module: Module; courseSlug: string }) {
  const duration = totalDuration(module.lessons);
  const lessons = module.lessons.filter(({ lesson }) => lesson?.slug && slugPattern.test(lesson.slug));

  return <details className={styles.module}>
    <summary className={styles.moduleSummary}>
      <span className={styles.moduleNumber}><span className="sr-only">Module </span>{module.moduleNumber}</span>
      <span className={styles.moduleCopy}><strong>{module.title}</strong>{module.summary && <span>{module.summary}</span>}</span>
      {duration && <span className={styles.moduleDuration}>{duration}</span>}
      <ChevronDown className={styles.moduleChevron} size={19} aria-hidden="true"/>
    </summary>
    {lessons.length ? <ul className={styles.lessons}>{lessons.map(({ _key, lesson, lessonNumber }) => lesson?.slug && <li key={_key}>
      <Link href={lessonHref(courseSlug, lesson.slug)}>
        <span className={styles.lessonNumber}>{module.moduleNumber}.{lessonNumber}</span>
        <span>{lesson.title}</span>
        {lesson.durationSeconds != null && lesson.durationSeconds > 0 && <span className={styles.lessonDuration}>{formatDuration(lesson.durationSeconds)}</span>}
      </Link>
    </li>)}</ul> : <p className={styles.noLessons}>No published lessons in this module.</p>}
  </details>;
}

async function CourseDetail({ params }: Props) {
  const { courseSlug } = await params;
  if (!slugPattern.test(courseSlug)) notFound();
  const course = await getCourse(courseSlug);
  if (!course) notFound();

  const lessonRefs = course.modules.flatMap(module => module.lessons);
  const firstLesson = lessonRefs.find(({ lesson }) => lesson?.slug && slugPattern.test(lesson.slug))?.lesson;
  const firstLessonHref = firstLesson?.slug ? lessonHref(courseSlug, firstLesson.slug) : null;
  const duration = totalDuration(lessonRefs);
  const moduleCount = course.modules.length;
  const moduleLabel = `${moduleCount} ${moduleCount === 1 ? "module" : "modules"}`;

  return <main className={styles.main}>
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <ol>
        <li><Link href="/courses">All Courses</Link></li>
        <li><ChevronRight size={14} aria-hidden="true"/><span aria-current="page">{course.title}</span></li>
      </ol>
    </nav>

    <div className={styles.hero}>
      <div className={styles.cover}>
        {course.coverImage?.asset
          ? <Image src={urlFor(course.coverImage).width(720).auto("format").url()} alt={course.coverImage.alt ?? ""}
            fill unoptimized loading="eager"/>
          : <BookOpen size={72} strokeWidth={1} aria-hidden="true"/>}
      </div>
      <div className={styles.heroCopy}>
        {course.popular && <p className={styles.popular}>Popular</p>}
        <h1>{course.title}</h1>
        <p className={styles.summary}>{course.summary}</p>
        <ul className={styles.meta} aria-label="Course details">
          <li className={styles.level}><ChartNoAxesColumnIncreasing aria-hidden="true"/>{course.level}</li>
          {duration && <li><Clock3 aria-hidden="true"/>{duration}</li>}
          <li><File aria-hidden="true"/>{moduleLabel}</li>
          {course.studentCount != null && <li><Users aria-hidden="true"/>{compactCount.format(course.studentCount)} {course.studentCount === 1 ? "student" : "students"}</li>}
        </ul>
        <div className={styles.actions}>
          {firstLessonHref && <LearningLink href={firstLessonHref}/>}
          <CourseBookmark key={courseSlug} courseSlug={courseSlug}/>
        </div>
      </div>
    </div>

    {!!course.learningOutcomes?.length && <section className={styles.outcomes} aria-labelledby="course-outcomes">
      <h2 id="course-outcomes">What you’ll learn</h2>
      <ul className={styles.outcomeGrid}>{course.learningOutcomes.map(outcome => {
        const Icon = outcomeIcons.get(outcome.icon ?? "") ?? BookOpen;
        return <li key={outcome._key}>
          <Icon className={styles.outcomeIcon} size={50} strokeWidth={1.15} aria-hidden="true"/>
          <div><h3>{outcome.title}</h3><p>{outcome.description}</p></div>
        </li>;
      })}</ul>
    </section>}

    <section className={styles.curriculum} aria-labelledby="course-content">
      <div className={styles.sectionHeading}>
        <h2 id="course-content">Course Content</h2>
        <p>{moduleLabel}{duration && <> <span aria-hidden="true">•</span> {duration}</>}</p>
      </div>
      {moduleCount > 0 ? <>
        <div className={styles.moduleList}>
          {course.modules.slice(0, initialModuleCount).map(module => <ModuleRow key={module._key} module={module} courseSlug={courseSlug}/>)}
        </div>
        {moduleCount > initialModuleCount && <MoreModules count={moduleCount}>
          {course.modules.slice(initialModuleCount).map(module => <ModuleRow key={module._key} module={module} courseSlug={courseSlug}/>)}
        </MoreModules>}
      </> : <p className={styles.noModules}>No modules have been published yet.</p>}
    </section>

    <section className={styles.progress} aria-labelledby="course-progress">
      <div>
        <h2 id="course-progress">Your Progress</h2>
        <p>Progress tracking is not available yet.</p>
      </div>
      {firstLessonHref && <LearningLink href={firstLessonHref}/>}
    </section>
  </main>;
}

export default function CoursePage(props: Props) {
  return <div className={`${home.canvas} ${styles.canvas}`}><div className={`${home.frame} ${styles.frame}`}>
    <HomeHeader authControls={<HomeAuthControls/>}/>
    <Suspense fallback={<p className={styles.loading} role="status">Loading course…</p>}>
      <CourseDetail {...props}/>
    </Suspense>
  </div></div>;
}
