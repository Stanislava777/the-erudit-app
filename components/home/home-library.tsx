"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense, use } from "react";
import { SearchForm } from "@/components/search/search-form";
import { CoursePreview } from "./course-preview";
import type { getHomeCatalog } from "./home-catalog";
import styles from "@/app/home.module.css";

type Catalog = ReturnType<typeof getHomeCatalog>;

function CatalogResults({ catalog }: { catalog: Catalog }) {
  const data = use(catalog);
  if ("unavailable" in data) {
    return <p role="status" className={styles.empty}>Courses are unavailable right now. Please try again later.</p>;
  }
  if (!data.courses.length) {
    return <p role="status" className={styles.empty}>No courses have been published yet.</p>;
  }

  return <div className={styles.courses}>{data.courses.map(course => <CoursePreview key={course.id} course={course}/>)}</div>;
}

export function HomeLibrary({ catalog }: { catalog: Catalog }) {
  return <>
    <section className={styles.hero} aria-labelledby="home-title">
      <p className={styles.eyebrow}>Intelligent Learning</p>
      <h1 id="home-title">Search your learning<br className={styles.desktopBreak}/> in plain English.</h1>
      <p className={styles.intro}>Browse the Vertex course catalog or find the lesson or video moment that teaches your topic.</p>
      <Link className={styles.explore} href="/courses">Explore Courses <ArrowRight size={24} strokeWidth={1.75} aria-hidden="true"/></Link>
      <SearchForm/>
    </section>
    <section id="courses" className={styles.catalog} aria-labelledby="courses-title">
      <div className={styles.catalogHeader}>
        <h2 id="courses-title">All Courses</h2>
        <Link href="/courses">View all courses <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true"/></Link>
      </div>
      <Suspense fallback={<p role="status" className={styles.empty}>Loading courses…</p>}>
        <CatalogResults catalog={catalog}/>
      </Suspense>
    </section>
  </>;
}
