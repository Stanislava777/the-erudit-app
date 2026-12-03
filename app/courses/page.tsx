import type { Metadata } from "next";
import { Suspense } from "react";
import { CoursePreview } from "@/components/home/course-preview";
import { HomeAuthControls } from "@/components/home/home-auth-controls";
import { getHomeCatalog } from "@/components/home/home-catalog";
import { HomeHeader } from "@/components/home/home-header";
import styles from "@/app/home.module.css";

export const metadata: Metadata = {
  title: "All Courses — Vertex",
  description: "Browse the full Vertex course catalog.",
};

async function CourseCatalog() {
  const catalog = await getHomeCatalog();

  if ("unavailable" in catalog) {
    return <p className={styles.empty}>Courses are unavailable right now. Please try again later.</p>;
  }
  if (!catalog.courses.length) {
    return <p className={styles.empty}>No courses have been published yet.</p>;
  }

  return <div className={styles.courses}>
    {catalog.courses.map(course => <CoursePreview key={course.id} course={course} heading="h2"/>)}
  </div>;
}

export default function CoursesPage() {
  return <div className={styles.canvas}>
    <div className={styles.frame}>
      <HomeHeader authControls={<HomeAuthControls/>}/>
      <main className={`${styles.catalog} ${styles.catalogPage}`}>
        <h1>All Courses</h1>
        <Suspense fallback={<p role="status" className={styles.empty}>Loading courses…</p>}>
          <CourseCatalog/>
        </Suspense>
      </main>
    </div>
  </div>;
}
