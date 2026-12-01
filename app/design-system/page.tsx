import { Accessibility, ArrowUpRight, Bell, Bookmark, ChartNoAxesColumn, ChevronRight, CirclePlay, Clock3, Eye, FileText, LayoutGrid, Search, Target, UserRound } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CourseCard } from "@/components/cards/course-card";
import { LessonCard } from "@/components/cards/lesson-card";
import { ResourceCard } from "@/components/cards/resource-card";
import { VideoCard } from "@/components/cards/video-card";
import { Button, type ButtonVariant } from "@/components/ui/button";
import { fieldClass, SearchInput, Select } from "@/components/ui/fields";
import { Badge, ProgressBar, StatusIndicator } from "@/components/ui/indicators";
import { Breadcrumbs, Navbar } from "@/components/ui/navigation";
import { cn } from "@/lib/utils";
import { PaginationExample } from "./examples";

export const metadata: Metadata = {
  title: "Vertex Design System",
  description: "Design tokens, components, and learning patterns for Vertex.",
};

const colors = [
  ["Azureish White", "#CFE6F0", "bg-azure"], ["Royal Brown", "#5D372C", "bg-neutral-800"],
  ["Pomona Green", "#27432B", "bg-pomona"], ["Blond", "#FFEDBB", "bg-blond"],
  ["Dust Storm", "#EDCACD", "bg-dust"], ["Carrot Orange", "#EB672D", "bg-primary-500"],
  ["Primary 400", "#F18657", "bg-primary-400"], ["Primary 300", "#F6AA88", "bg-primary-300"],
  ["Primary 200", "#FBD1BE", "bg-primary-200"], ["Primary 100", "#FEF1EB", "bg-primary-100"],
  ["Warm Surface", "#FAF5EC", "bg-neutral-100"], ["Paper Canvas", "#FFFDF8", "bg-neutral-50"],
] as const;

const scale = [
  ["Display 1", "font-display text-display-1", "Playfair Display", "48 / 56", "Bold"],
  ["Display 2", "font-display text-display-2", "Playfair Display", "36 / 44", "Bold"],
  ["Heading 1", "text-heading-1", "Inter", "28 / 36", "Semibold"],
  ["Heading 2", "text-heading-2", "Inter", "22 / 30", "Semibold"],
  ["Heading 3", "text-heading-3", "Inter", "18 / 26", "Medium"],
  ["Body Large", "text-body-lg", "Inter", "16 / 24", "Regular"],
  ["Body", "text-body", "Inter", "14 / 20", "Regular"],
  ["Small", "text-small", "Inter", "12 / 16", "Regular"],
] as const;

const spacing = [[4, "size-1"], [8, "size-2"], [12, "size-3"], [16, "size-4"], [24, "size-6"], [32, "size-8"], [40, "size-10"], [48, "size-12"], [64, "size-16"]] as const;
const radii = [["4px", "rounded-xs"], ["8px", "rounded-sm"], ["12px", "rounded-md"], ["16px", "rounded-lg"], ["24px", "rounded-xl"], ["Full", "rounded-full"]] as const;
const shadows = [["Small", "shadow-sm"], ["Medium", "shadow-md"], ["Large", "shadow-lg"], ["Extra large", "shadow-xl"]] as const;
const buttonVariants = [["primary", "Get Started"], ["secondary", "Explore"], ["tertiary", "View Lesson"], ["text", "Watch Video"]] as const satisfies readonly [ButtonVariant, string][];
const icons = [Bell, Search, CirclePlay, FileText, Bookmark, ChartNoAxesColumn, Clock3, UserRound, ChevronRight];

function Section({ no, label, title, wide, children }: { no: string; label: string; title: string; wide?: boolean; children: ReactNode }) {
  return <section id={`section-${no}`} aria-labelledby={`heading-${no}`} className={cn("min-w-0 scroll-mt-6 space-y-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm sm:p-6", wide && "lg:col-span-2")}>
    <header>
      <p className="mb-1 text-small font-semibold tracking-widest text-primary-700 uppercase">{no} {label}</p>
      <h2 id={`heading-${no}`} className="text-heading-2 text-pomona">{title}</h2>
    </header>
    {children}
  </section>;
}

export default function DesignSystemPage() {
  return <>
    <main className="mx-auto max-w-[1248px] px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
        <div>
          <p className="mb-2 text-small font-semibold tracking-widest text-primary-700 uppercase">Reference • All template components</p>
          <h1 className="font-display text-display-2 text-pomona sm:text-display-1">Vertex Design System Spec</h1>
        </div>
        <p className="max-w-72 text-body text-neutral-600">The visual foundations and interface patterns behind the Vertex learning platform.</p>
      </header>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Section no="01" label="Colors — Core palette & tints" title="Color Tokens" wide>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {colors.map(([name, hex, swatch]) => <li className="overflow-hidden rounded-md border border-neutral-200" key={name}>
              <span className={cn("block h-16", swatch)} aria-hidden="true"/>
              <div className="space-y-0.5 px-3 py-2"><p className="text-small font-semibold text-pomona">{name}</p><p className="font-mono text-small text-neutral-600">{hex}</p></div>
            </li>)}
          </ul>
        </Section>
        <Section no="02" label="Typography" title="Font Families & Tinted Surfaces">
          <div className="grid gap-3">
            <div className="flex items-center gap-4 rounded-md border border-neutral-200 bg-neutral-50 p-4"><span className="w-16 shrink-0 font-display text-display-1 text-pomona" aria-hidden="true">Ag</span><div><h3 className="text-heading-3 text-pomona">Playfair Display</h3><p className="text-neutral-600">Elegant • Readable • Timeless</p></div></div>
            <div className="flex items-center gap-4 rounded-md border border-neutral-200 bg-neutral-50 p-4"><span className="w-16 shrink-0 text-display-1" aria-hidden="true">Ag</span><div><h3 className="text-heading-3 text-pomona">Inter</h3><p className="text-neutral-600">Clean • Modern • Highly legible</p></div></div>
            <div className="grid gap-2 sm:grid-cols-3">
              {([["Blond Surface", "Warm Highlight", "border-blond bg-blond-soft"], ["Azure Surface", "Cool Clarity", "border-azure bg-azure-soft"], ["Dust Surface", "Soft Accent", "border-dust bg-dust-soft"]] as const).map(([label, title, tint]) => <div key={label} className={cn("rounded-md border p-3", tint)}><p className="text-small text-neutral-600">{label}</p><p className="font-medium text-pomona">{title}</p></div>)}
            </div>
          </div>
        </Section>
        <Section no="03" label="Type scale" title="Hierarchy & Sizing">
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Typography scale">
            <table className="w-full min-w-[400px] border-collapse text-left text-small">
              <thead><tr>{["Style", "Font", "Size / LH", "Weight"].map(label => <th scope="col" key={label} className="border-b border-neutral-200 p-2 text-neutral-600 uppercase">{label}</th>)}</tr></thead>
              <tbody>{scale.map(([name, style, font, size, weight]) => <tr key={name} className="border-b border-neutral-200 last:border-0"><th scope="row" className="p-2 font-normal whitespace-nowrap text-pomona"><span className={style}>{name}</span></th><td className="p-2">{font}</td><td className="p-2 whitespace-nowrap">{size}</td><td className="p-2">{weight}</td></tr>)}</tbody>
            </table>
          </div>
        </Section>
        <Section no="04" label="Spacing system" title="Base Unit: 4px">
          <ul className="flex flex-wrap items-end justify-between gap-3">{spacing.map(([px, size]) => <li key={px} className="flex min-w-8 flex-col items-center gap-1">
            <span className={cn("rounded-xs border border-primary-400 bg-primary-200", size)} aria-hidden="true"/><span className="font-medium text-pomona">{px}</span><span className="text-small text-neutral-600">{px / 16}rem</span>
          </li>)}</ul>
        </Section>
        <Section no="05" label="Radius & shadows" title="Corners & Elevation">
          <ul className="flex flex-wrap justify-between gap-3">{radii.map(([label, radius]) => <li key={label} className="grid justify-items-center gap-1 text-small text-neutral-600"><span className={cn("size-11 border-2 border-pomona bg-azure-soft", radius)} aria-hidden="true"/>{label}</li>)}</ul>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">{shadows.map(([label, shadow]) => <li key={label} className={cn("rounded-md border border-neutral-200 bg-white p-3 text-small font-medium text-pomona", shadow)}>{label}</li>)}</ul>
        </Section>
        <Section no="06" label="Icons" title="Outline & Filled Sets (24px Grid)">
          {(["Outline", "Filled"] as const).map(style => <div key={style} className="space-y-2">
            <p className="text-small font-medium text-pomona">{style === "Outline" ? "Outline Style (2px stroke, rounded caps)" : "Filled Style"}</p>
            <ul className="flex flex-wrap gap-2">{icons.map((Icon, index) => <li key={index} className={cn("grid size-11 place-items-center rounded-md border border-neutral-200", style === "Outline" ? "bg-neutral-50 text-pomona" : "bg-pomona text-white")}><Icon size={20} aria-hidden="true" fill={style === "Filled" && [0, 4, 7].includes(index) ? "currentColor" : "none"}/></li>)}</ul>
          </div>)}
        </Section>
        <Section no="07" label="Buttons" title="Variants & States (44px Height, 12px Radius)">
          <div className="space-y-3">
            {(["Default", "Hover", "Disabled"] as const).map(state => <div className="flex flex-wrap items-center gap-2" key={state}>
              <p className="w-16 text-small font-medium text-neutral-600">{state}</p>
              <div className="flex flex-wrap gap-2">{buttonVariants.map(([variant, label]) => <Button className="px-3" key={variant} variant={variant} preview={state === "Hover" ? "hover" : undefined} disabled={state === "Disabled"}>{label}</Button>)}</div>
            </div>)}
          </div>
        </Section>
        <Section no="08" label="Inputs" title="Form Controls">
          <div className="grid gap-3">
            <label className="grid gap-1 font-medium text-pomona">Email / Text Field<input className={fieldClass} type="email" placeholder="name@vertex.edu"/></label>
            <SearchInput aria-label="Search example" placeholder="Search anything…"/>
            <Select aria-label="Example category" defaultValue="all"><option value="all">Most Relevant (All)</option><option value="course">Courses</option><option value="video">Videos</option><option value="lesson">Lessons</option><option value="resource">Resources</option></Select>
          </div>
        </Section>
        <div className="grid min-w-0 gap-6">
          <Section no="09" label="Badges" title="Category Labels"><div className="flex flex-wrap gap-2"><Badge variant="video">Video</Badge><Badge variant="lesson">Lesson</Badge><Badge variant="popular">Popular</Badge><Badge variant="featured">Featured</Badge></div></Section>
          <Section no="10" label="Status" title="Learning States"><div className="flex flex-wrap gap-4">{(["In progress", "Completed", "Now playing", "Locked"] as const).map(status => <StatusIndicator key={status} status={status}/>)}</div></Section>
          <Section no="11" label="Progress" title="Completion Meter"><ProgressBar value={68} label="Example lesson progress"/></Section>
        </div>
        <Section no="12" label="Cards" title="Courses, Lessons & Resources" wide>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <CourseCard monogram="N" title="Next.js for Production" description="Build scalable, high-performance web applications with Next.js." metadata="Intermediate • 18h 24m • 12 modules" status="In progress"/>
            <VideoCard title="Data Fetching in Server Components" description="Fetch data on the server using async/await and Next.js best practices." metadata="Lesson 5.1 • 12:45" status="Now playing" startLabel="12:45"/>
            <LessonCard title="Data Fetching & Caching" description="Explore how to fetch, cache, and revalidate data in Next.js." metadata="Module 5" status="Completed"/>
            <ResourceCard title="Caching & Revalidation Guide" description="A guide to caching strategies, ISR headers, and tag invalidation." metadata="PDF • 1.2 MB"/>
          </div>
        </Section>
        <Section no="13" label="Navigation" title="Navbar, Breadcrumbs & Pagination" wide>
          <Navbar currentHref="/design-system" links={[{ href: "/", label: "Home" }, { href: "/design-system", label: "Design System" }, { href: "#section-14", label: "Principles" }]} actions={<a href="#section-08" className="grid size-11 place-items-center rounded-md border border-neutral-200 text-pomona hover:bg-neutral-100" aria-label="Go to search input example"><Search size={18} aria-hidden="true"/></a>}/>
          <Breadcrumbs items={[{ label: "Vertex", href: "/" }, { label: "Design System" }]}/>
          <PaginationExample/>
        </Section>
        <Section no="14" label="Principles" title="Built for Clarity & Focus" wide>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {([[Eye, "Clarity First", "Every element should communicate clearly."], [LayoutGrid, "Consistency", "Use components consistently across the platform."], [Target, "Focus & Calm", "Remove noise and help learners focus."], [Accessibility, "Accessible", "Design with accessibility and inclusivity in mind."]] as const).map(([Icon, title, copy]) => <div className="flex gap-3 rounded-md border border-neutral-200 p-4" key={title}>
              <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-pomona-soft text-pomona"><Icon size={19} aria-hidden="true"/></span><div><h3 className="font-semibold text-pomona">{title}</h3><p className="text-neutral-600">{copy}</p></div>
            </div>)}
          </div>
        </Section>
      </div>
    </main>
    <footer className="bg-pomona text-blond"><div className="mx-auto flex max-w-[1248px] flex-wrap items-center justify-between gap-4 px-6 py-8">
      <p><span className="font-display text-heading-2">Vertex</span><span className="ml-3 text-small">Design System • v1.0</span></p>
      <a href="#section-01" className="inline-flex min-h-11 items-center gap-1 text-small hover:underline">Back to tokens <ArrowUpRight size={14} aria-hidden="true"/></a>
    </div></footer>
  </>;
}
