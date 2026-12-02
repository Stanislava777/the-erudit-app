"use client";

import { useEffect, useRef } from "react";
import { SearchInput } from "@/components/ui/fields";
import styles from "@/app/home.module.css";

export function SearchForm({ query = "", className = "" }: { query?: string; className?: string }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, []);

  return <form className={`${styles.search} ${className}`} role="search" action="/search">
    <SearchInput ref={input} name="q" defaultValue={query} required maxLength={160} aria-label="Search lessons"
      placeholder="Search lessons and video topics…" className={styles.searchInput} iconClassName={styles.searchIcon}/>
    <button type="submit" className={styles.shortcut} aria-label="Search">
      <span className="sm:hidden">Go</span><kbd className="hidden sm:inline" aria-hidden="true">⌘ K</kbd>
    </button>
  </form>;
}
