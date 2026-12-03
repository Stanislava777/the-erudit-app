import { BookOpen, ChartNoAxesColumnIncreasing, Clock3, File } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import styles from "@/app/home.module.css";

export type HomeCourse = {
  id: string;
  href: string | null;
  title: string;
  description: string;
  level: string;
  duration: string | null;
  modules: number;
  cover: { src: string; alt: string } | null;
};

export function CoursePreview({ course, heading: Heading = "h3" }: { course: HomeCourse; heading?: "h2" | "h3" }) {
  return <Card className={`${styles.course} relative`}>
    <div className={styles.courseBody}>
      <div className={styles.courseMark}>
        {course.cover
          ? <Image src={course.cover.src} alt={course.cover.alt} width={74} height={74} unoptimized className={styles.courseCover}/>
          : <span className={styles.courseCoverFallback} aria-hidden="true"><BookOpen size={30}/></span>}
      </div>
      <Heading className={styles.courseTitle}>{course.href ? <Link className="after:absolute after:inset-0 after:rounded-lg hover:underline" href={course.href}>{course.title}</Link> : course.title}</Heading>
      <p>{course.description}</p>
    </div>
    <ul className={styles.courseMeta} aria-label="Course details">
      <li><ChartNoAxesColumnIncreasing aria-hidden="true"/>{course.level}</li>
      {course.duration && <li><Clock3 aria-hidden="true"/>{course.duration}</li>}
      <li><File aria-hidden="true"/>{course.modules} {course.modules === 1 ? "module" : "modules"}</li>
    </ul>
  </Card>;
}
