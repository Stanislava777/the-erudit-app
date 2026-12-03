"use client";

import { Bookmark, ChevronDown } from "lucide-react";
import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import styles from "./course.module.css";

const bookmarkEvent = "vertex:course-bookmark";

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(bookmarkEvent, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(bookmarkEvent, notify);
  };
}

export function CourseBookmark({ courseSlug }: { courseSlug: string }) {
  const key = `vertex:course-bookmark:${courseSlug}`;
  const [unavailable, setUnavailable] = useState(false);
  const bookmarked = useSyncExternalStore(subscribe, () => {
    try { return window.localStorage.getItem(key) === "1"; } catch { return false; }
  }, () => false);

  function toggle() {
    try {
      if (bookmarked) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, "1");
      window.dispatchEvent(new Event(bookmarkEvent));
      setUnavailable(false);
    } catch {
      setUnavailable(true);
    }
  }

  return <>
    <button className={`${styles.action} ${styles.bookmark}`} type="button" aria-pressed={bookmarked}
      title="Bookmarks are saved on this browser" onClick={toggle}>
      <Bookmark size={20} fill={bookmarked ? "currentColor" : "none"} aria-hidden="true"/> Bookmark
    </button>
    {unavailable && <p className={styles.bookmarkStatus} role="status">This browser couldn’t save the bookmark.</p>}
  </>;
}

export function MoreModules({ count, children }: { count: number; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const list = useRef<HTMLDivElement>(null);

  function reveal() {
    setExpanded(true);
    requestAnimationFrame(() => list.current?.querySelector("summary")?.focus());
  }

  return <>
    <div id={listId} ref={list} hidden={!expanded} className={styles.moreList}>{children}</div>
    <div className={styles.more}>
      <button className={`${styles.action} ${styles.bookmark}`} type="button"
        aria-expanded={expanded} aria-controls={listId} onClick={expanded ? () => setExpanded(false) : reveal}>
        {expanded ? "Show fewer modules" : `Show all ${count} modules`} <ChevronDown size={18} aria-hidden="true"/>
      </button>
    </div>
  </>;
}
