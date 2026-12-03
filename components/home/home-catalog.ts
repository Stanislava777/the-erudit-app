import "server-only";

import { getCatalog } from "@/sanity/lib/content";
import { urlFor } from "@/sanity/lib/image";
import type { HomeCourse } from "./course-preview";

type HomeCatalog = { courses: HomeCourse[] } | { unavailable: true };

function formatDuration(seconds: number | null) {
  if (seconds === null || seconds <= 0) return null;
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return hours ? `${hours}h${remainder ? ` ${remainder}m` : ""}` : `${minutes}m`;
}

export async function getHomeCatalog(): Promise<HomeCatalog> {
  try {
    const courses = await getCatalog();

    return {
      courses: courses.map((course) => ({
        id: course._id,
        href: course.slug ? `/courses/${encodeURIComponent(course.slug)}` : null,
        title: course.title,
        description: course.summary,
        level: course.level.charAt(0).toUpperCase() + course.level.slice(1),
        duration: formatDuration(course.totalDurationSeconds),
        modules: course.moduleCount,
        cover: course.coverImage?.asset
          ? {
              src: urlFor(course.coverImage).size(160, 160).fit("crop").auto("format").url(),
              alt: course.coverImage.alt ?? "",
            }
          : null,
      })),
    };
  } catch {
    console.error("Vertex home catalog: could not read published content.");
    return { unavailable: true };
  }
}
