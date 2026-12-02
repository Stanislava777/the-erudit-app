import "server-only";

import type { QueryParams } from "next-sanity";
import { getSanityReadClient } from "./client.ts";

type ContentType = "course" | "lesson" | "instructor" | "category" | "video";

export function sanityFetch<const Query extends string>({
  query,
  params = {},
  types,
  signal,
}: {
  query: Query;
  params?: QueryParams;
  types: readonly ContentType[];
  signal?: AbortSignal;
}) {
  return getSanityReadClient().fetch(query, params, {
    cache: "force-cache",
    ...(signal ? { signal } : {}),
    next: {
      revalidate: 60,
      tags: ["vertex:content", ...types.map((type) => `vertex:${type}`)],
    },
  });
}
