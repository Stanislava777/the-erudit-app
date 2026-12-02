import { BookOpen, ChartNoAxesColumnIncreasing, Clock3, File } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import styles from "@/app/home.module.css";

export type HomeCourse = {
  id: string;
  title: string;
  description: string;
  level: string;
  duration: string | null;
  modules: number;
  cover: { src: string; alt: string } | null;
};

export function CoursePreview({ course }: { course: HomeCourse }) {
  return <Card className={styles.course}>
    <div className={styles.courseBody}>
      <div className={styles.courseMark}>
        {course.cover
          ? <Image src={course.cover.src} alt={course.cover.alt} width={74} height={74} unoptimized className={styles.courseCover}/>
          : <span className={styles.courseCoverFallback} aria-hidden="true"><BookOpen size={30}/></span>}
      </div>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
    </div>
    <ul className={styles.courseMeta} aria-label="Course details">
      <li><ChartNoAxesColumnIncreasing aria-hidden="true"/>{course.level}</li>
      {course.duration && <li><Clock3 aria-hidden="true"/>{course.duration}</li>}
      <li><File aria-hidden="true"/>{course.modules} {course.modules === 1 ? "module" : "modules"}</li>
    </ul>
  </Card>;
}
