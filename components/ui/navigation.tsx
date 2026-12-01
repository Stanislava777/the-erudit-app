import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

type NavLink = { href: string; label: string };

export function Navbar({ links, currentHref, actions, navigationEnd, variant = "panel" }: { links: NavLink[]; currentHref?: string; actions?: ReactNode; navigationEnd?: ReactNode; variant?: "panel" | "site" }) {
  const site = variant === "site";
  return <header className={cn("flex flex-wrap items-center gap-y-2", site
    ? "min-h-24 gap-x-6 border-b border-neutral-200 px-[4%] py-3 text-neutral-950 sm:gap-x-14"
    : "justify-between gap-x-6 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3")}>
    <Link href="/" className={cn("inline-flex min-h-11 items-center gap-2", site ? "text-2xl font-bold tracking-tight" : "font-display text-heading-2 text-pomona")} aria-label="Vertex home">
      <Image src="/vertex.svg" alt="" width={site ? 35 : 28} height={site ? 35 : 28} loading="eager"/>Vertex
    </Link>
    <nav aria-label="Primary navigation" className="order-last w-full sm:order-none sm:w-auto">
      <ul className={cn("flex flex-wrap items-center", site ? "gap-x-8 sm:gap-x-10" : "gap-x-4")}>{links.map(({ href, label }) => <li key={href}>
        <Link href={href} aria-current={href === currentHref ? "page" : undefined} className={cn("inline-flex min-h-11 items-center border-b-2 border-transparent font-medium hover:text-primary-700", href === currentHref && "border-primary-500 text-primary-700")}>{label}</Link>
      </li>)}{navigationEnd}</ul>
    </nav>
    {actions && <div className={cn("flex items-center gap-2", site && "ml-auto sm:gap-3")}>{actions}</div>}
  </header>;
}

export function Breadcrumbs({ items }: { items: readonly { label: string; href?: string }[] }) {
  return <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-2 text-small">
    {items.map(({ label, href }, i) => <li key={`${i}-${label}`} className="inline-flex items-center gap-2">
      {i > 0 && <ChevronRight size={14} aria-hidden="true" className="text-neutral-500"/>}
      {i === items.length - 1
        ? <span aria-current="page" className="font-semibold text-pomona">{label}</span>
        : href ? <Link className="py-2 text-neutral-600 hover:text-primary-700 hover:underline" href={href}>{label}</Link> : <span>{label}</span>}
    </li>)}
  </ol></nav>;
}

export function Pagination({ page, totalPages, onPageChange }: { page: number; totalPages: number; onPageChange: (page: number) => void }) {
  if (totalPages < 2) return null;
  const pages = Array.from(new Set([1, page - 1, page, page + 1, totalPages])).filter(n => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  return <nav aria-label="Pagination"><ul className="flex flex-wrap items-center gap-1">
    <li><Button variant="tertiary" className="w-11 px-0" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)}><ChevronLeft size={16} aria-hidden="true"/></Button></li>
    {pages.map((n, i) => <li key={n} className="flex items-center gap-1">
      {i > 0 && n - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
      <Button variant={n === page ? "secondary" : "tertiary"} className="w-11 px-0" aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined} onClick={() => onPageChange(n)}>{n}</Button>
    </li>)}
    <li><Button variant="tertiary" className="w-11 px-0" aria-label="Next page" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}><ChevronRight size={16} aria-hidden="true"/></Button></li>
  </ul></nav>;
}
