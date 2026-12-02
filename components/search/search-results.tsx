"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, CirclePlay, FileText, Folder, Search } from "lucide-react";
import { formatSeconds, lessonHref, searchEvent, type SearchCard } from "@/lib/search/contracts";
import { SearchForm } from "./search-form";
import styles from "./search.module.css";

function ResultCard({ card }: { card: SearchCard }) {
  const video = card.kind === "video" && card.startSeconds !== null;
  const href = lessonHref(card.course.slug, card.lessonSlug, card.startSeconds);
  return <li className={styles.card}>
    {video ? <div className={styles.thumbnail}>
      {card.thumbnail && <Image src={card.thumbnail} alt="" width={480} height={270} unoptimized/>}
      <CirclePlay size={44} aria-hidden="true"/>
      {card.durationSeconds !== null && <span className={styles.duration}>{formatSeconds(card.durationSeconds)}</span>}
    </div> : <div className={styles.points}>
      <FileText size={19} aria-hidden="true"/>
      {!!card.keyPoints.length && <ul>{card.keyPoints.map((point, index) => <li key={`${index}:${point}`}>{point}</li>)}</ul>}
    </div>}
    <div className={styles.cardBody}>
      <div className={styles.cardTop}>
        <p>{card.course.icon ? <Image src={card.course.icon} alt="" width={23} height={23} unoptimized/> : <BookOpen size={23} aria-hidden="true"/>}{card.course.title}</p>
        <span className={video ? styles.video : styles.lesson}>{video ? "Video" : "Lesson"}</span>
      </div>
      <h2>{card.title}</h2>
      <p className={styles.description}>{card.description}</p>
      <div className={styles.cardFoot}>
        <p><FileText size={15} aria-hidden="true"/> Lesson {card.moduleNumber}.{card.lessonNumber}
          <Folder size={15} aria-hidden="true"/> {card.moduleTitle}</p>
        <Link href={href} aria-label={`${video ? `Watch from ${formatSeconds(card.startSeconds!)}` : "View lesson"}: ${card.title} (${card.course.title})`}>
          {video && <CirclePlay size={17} aria-hidden="true"/>}
          {video ? `Watch from ${formatSeconds(card.startSeconds!)}` : "View lesson"} <ChevronRight size={15} aria-hidden="true"/>
        </Link>
      </div>
    </div>
  </li>;
}

export function SearchResults({ query, invalid }: { query: string; invalid: boolean }) {
  const [results, setResults] = useState<SearchCard[] | null>(null);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [sort, setSort] = useState("relevance");

  useEffect(() => {
    if (!query) return;
    const request = new AbortController();
    async function run() {
      try {
        const response = await fetch(`/api/search?${new URLSearchParams({ q: query })}`, { signal: request.signal });
        if (!response.ok || !response.body) throw new Error("Search unavailable");
        const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
        let pending = "";
        let finished = false;
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            pending += value;
            const lines = pending.split("\n");
            pending = lines.pop() ?? "";
            for (const line of lines) {
              const event = searchEvent.parse(JSON.parse(line));
              if (event.type === "error") throw new Error("Search unavailable");
              if (event.type === "results") setResults(event.cards);
              if (event.type === "done") finished = true;
            }
          }
          if (!finished || pending) throw new Error("Incomplete search response");
          setDone(true);
        } finally {
          await reader.cancel().catch(() => undefined);
          reader.releaseLock();
        }
      } catch {
        if (!request.signal.aborted) setFailed(true);
      }
    }
    void run();
    return () => request.abort();
  }, [query, attempt]);

  const ordered = sort === "course" && results
    ? [...results].sort((a, b) => a.course.title.localeCompare(b.course.title) || a.moduleNumber - b.moduleNumber || a.lessonNumber - b.lessonNumber)
    : results;
  const courseCount = new Set(results?.map(card => card.course.slug)).size;
  return <main className={styles.main}>
    <div className={styles.heading}>
      <span className={styles.kicker}>Search results</span>
      <h1>{query ? <>Results for <em>“{query}”</em></> : "Search your learning"}</h1>
      <p role="status">{invalid ? "Enter a search term of up to 160 characters." : failed ? "Search couldn’t finish."
        : results && (done || results.length) ? `Found ${results.length} ${results.length === 1 ? "result" : "results"} across ${courseCount} ${courseCount === 1 ? "course" : "courses"}`
          : query ? "Searching the catalog…" : "Find lessons and exact video moments across the catalog."}</p>
      <SearchForm query={query} className={styles.form}/>
    </div>
    {failed && <div className={styles.fallback}><p>Search is temporarily unavailable.</p>
      <button onClick={() => { setFailed(false); setResults(null); setDone(false); setAttempt(value => value + 1); }}>Try again</button>
    </div>}
    {!!ordered?.length && <>
      <div className={styles.toolbar}><p>{ordered.length} {ordered.length === 1 ? "result" : "results"}</p>
        <label><span className="sr-only">Sort results</span><select value={sort} onChange={event => setSort(event.target.value)}>
          <option value="relevance">Most Relevant</option><option value="course">Course Name</option>
        </select></label>
      </div>
      <ul className={styles.cards}>{ordered.map(card => <ResultCard key={card.id} card={card}/>)}</ul>
    </>}
    <div className={styles.fallback}>
      <Search aria-hidden="true"/>
      <div><p>{done && !results?.length ? "No lessons or video moments matched." : "Can’t find what you’re looking for?"}</p>
        <small>Try different keywords or browse our full course catalog.</small></div>
      <Link href="/#courses">Browse all courses <ArrowRight size={17} aria-hidden="true"/></Link>
    </div>
  </main>;
}
