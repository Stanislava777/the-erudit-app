import { Suspense } from "react";
import type { Metadata } from "next";
import { HomeAuthControls } from "@/components/home/home-auth-controls";
import { HomeHeader } from "@/components/home/home-header";
import { SearchResults } from "@/components/search/search-results";
import { querySchema } from "@/lib/search/contracts";
import styles from "@/app/home.module.css";

export const metadata: Metadata = { title: "Search lessons — Vertex", robots: { index: false, follow: true } };

async function Results({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = querySchema.safeParse(q);
  return <SearchResults key={query.data ?? ""} query={query.data ?? ""} invalid={q !== undefined && !query.success}/>;
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return <div className={styles.canvas}><div className={styles.frame}>
    <HomeHeader authControls={<HomeAuthControls/>}/>
    <Suspense fallback={<p className="p-8 text-center" role="status">Loading search…</p>}>
      <Results searchParams={searchParams}/>
    </Suspense>
  </div></div>;
}
