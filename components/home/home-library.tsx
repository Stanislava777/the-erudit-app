"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { SearchInput } from "@/components/ui/fields";
import { CoursePreview, type HomeCourse } from "./course-preview";
import styles from "@/app/home.module.css";

const courses: readonly HomeCourse[] = [
  { mark: "next", title: "Next.js for Production", description: "Build scalable, high-performance web applications with Next.js.", level: "Intermediate", duration: "18h 24m", modules: 12 },
  { mark: "docker", title: "Docker Essentials", description: "Containerize applications and streamline your development workflow.", level: "Beginner", duration: "10h 12m", modules: 8 },
  { mark: "typescript", title: "TypeScript Deep Dive", description: "Go beyond the basics and write safer, more expressive code.", level: "Intermediate", duration: "14h 36m", modules: 10 },
];

export function HomeLibrary() {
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

  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = courses.filter(course => tokens.every(word => `${course.title} ${course.description} ${course.level}`.toLowerCase().includes(word)));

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
      <p className={styles.intro}>Vertex understands what you want to learn and finds the exact lessons across all your courses.</p>
      <a className={styles.explore} href="#courses">Explore Courses <ArrowRight size={24} strokeWidth={1.75} aria-hidden="true"/></a>
      <form className={styles.search} role="search" onSubmit={submit}>
        <SearchInput ref={input} name="q" aria-label="Search courses" aria-describedby="home-search-hint" placeholder="Ask anything about your learning..." className={styles.searchInput} iconClassName={styles.searchIcon} onChange={(event) => {
          if (!event.currentTarget.value) setQuery("");
        }}/>
        <span className="sr-only" id="home-search-hint">Press Enter to search the sample course catalog.</span>
        <button type="button" className={styles.shortcut} onClick={() => input.current?.focus()} aria-label="Focus course search (Command or Control K)"><kbd>⌘ K</kbd></button>
      </form>
    </section>
    <section id="courses" className={styles.catalog} aria-labelledby="courses-title">
      <div className={styles.catalogHeader}>
        <h2 id="courses-title" ref={coursesHeading} tabIndex={-1}>{query ? "Matching Courses" : "All Courses"}</h2>
        <a href="#courses" onClick={reset}>View all courses <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true"/></a>
      </div>
      <p role="status" className="sr-only">{query ? `${results.length} ${results.length === 1 ? "course" : "courses"} found` : "Showing all courses"}</p>
      {results.length ? <div className={styles.courses}>{results.map(course => <CoursePreview key={course.mark} course={course}/>)}</div> :
        <div className={styles.empty}>No courses match “{query}”. Try a course name or <button type="button" onClick={reset}>clear your search</button>.</div>}
    </section>
  </>;
}
