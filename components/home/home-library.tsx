"use client";

import { ArrowRight } from "lucide-react";
import { Suspense, use, useEffect, useRef, useState, type FormEvent } from "react";
import { SearchInput } from "@/components/ui/fields";
import { CoursePreview } from "./course-preview";
import type { getHomeCatalog } from "./home-catalog";
import styles from "@/app/home.module.css";

type Catalog = ReturnType<typeof getHomeCatalog>;

function CatalogResults({ catalog, query, reset }: { catalog: Catalog; query: string; reset: () => void }) {
  const data = use(catalog);
  if ("unavailable" in data) {
    return <p role="status" className={styles.empty}>Courses are unavailable right now. Please try again later.</p>;
  }
  if (!data.courses.length) {
    return <p role="status" className={styles.empty}>No courses have been published yet.</p>;
  }

  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = data.courses.filter(course => tokens.every(word => `${course.title} ${course.description} ${course.level}`.toLowerCase().includes(word)));

  return <>
    <p role="status" className="sr-only">{query ? `${results.length} ${results.length === 1 ? "course" : "courses"} found` : "Showing all courses"}</p>
    {results.length ? <div className={styles.courses}>{results.map(course => <CoursePreview key={course.id} course={course}/>)}</div> :
      <div className={styles.empty}>No courses match “{query}”. Try a course name or <button type="button" onClick={reset}>clear your search</button>.</div>}
  </>;
}

export function HomeLibrary({ catalog }: { catalog: Catalog }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const coursesHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(input.current?.value.trim() ?? "");
    coursesHeading.current?.focus();
  }

  function reset() {
    if (input.current) input.current.value = "";
    setQuery("");
  }

  return <>
    <section className={styles.hero} aria-labelledby="home-title">
      <p className={styles.eyebrow}>Intelligent Learning</p>
      <h1 id="home-title">Search your learning<br className={styles.desktopBreak}/> in plain English.</h1>
      <p className={styles.intro}>Browse the Vertex course catalog or search by course name, topic, or level.</p>
      <a className={styles.explore} href="#courses">Explore Courses <ArrowRight size={24} strokeWidth={1.75} aria-hidden="true"/></a>
      <form className={styles.search} role="search" onSubmit={submit}>
        <SearchInput ref={input} name="q" aria-label="Search courses" aria-describedby="home-search-hint" placeholder="Search courses by name, topic, or level..." className={styles.searchInput} iconClassName={styles.searchIcon} onChange={(event) => {
          if (!event.currentTarget.value) setQuery("");
        }}/>
        <span className="sr-only" id="home-search-hint">Press Enter to search the course catalog.</span>
        <button type="button" className={styles.shortcut} onClick={() => input.current?.focus()} aria-label="Focus course search (Command or Control K)"><kbd>⌘ K</kbd></button>
      </form>
    </section>
    <section id="courses" className={styles.catalog} aria-labelledby="courses-title">
      <div className={styles.catalogHeader}>
        <h2 id="courses-title" ref={coursesHeading} tabIndex={-1}>{query ? "Matching Courses" : "All Courses"}</h2>
        <a href="#courses" onClick={reset}>View all courses <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true"/></a>
      </div>
      <Suspense fallback={<p role="status" className={styles.empty}>Loading courses…</p>}>
        <CatalogResults catalog={catalog} query={query} reset={reset}/>
      </Suspense>
    </section>
  </>;
}
