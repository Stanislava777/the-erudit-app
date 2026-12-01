import { ChartNoAxesColumnIncreasing, Clock3, File } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import styles from "@/app/home.module.css";

export type HomeCourse = {
  mark: "next" | "docker" | "typescript";
  title: string;
  description: string;
  level: string;
  duration: string;
  modules: number;
};

function CourseMark({ mark }: { mark: HomeCourse["mark"] }) {
  if (mark === "docker") return <Image src="/vertex-home-docker.png" alt="" width={80} height={72} className={styles.docker}/>;
  if (mark === "typescript") return <span aria-hidden="true" className={styles.typescript}>TS</span>;
  return <svg viewBox="0 0 74 74" className={styles.nextLogo} aria-hidden="true">
    <defs><linearGradient id="home-next-mark" x1="20" y1="20" x2="53" y2="59" gradientUnits="userSpaceOnUse"><stop offset=".65" stopColor="white"/><stop offset="1" stopColor="#777"/></linearGradient></defs>
    <rect width="74" height="74" rx="10" fill="#101010"/>
    <path d="M22 53V22h4l27 34M50 22v23" stroke="url(#home-next-mark)" strokeWidth="5" fill="none"/>
  </svg>;
}

export function CoursePreview({ course }: { course: HomeCourse }) {
  return <Card className={styles.course}>
    <div className={styles.courseBody}>
      <div className={styles.courseMark}><CourseMark mark={course.mark}/></div>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
    </div>
    <ul className={styles.courseMeta} aria-label="Course details">
      <li><ChartNoAxesColumnIncreasing aria-hidden="true"/>{course.level}</li>
      <li><Clock3 aria-hidden="true"/>{course.duration}</li>
      <li><File aria-hidden="true"/>{course.modules} modules</li>
    </ul>
  </Card>;
}
