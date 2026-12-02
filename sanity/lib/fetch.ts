import "server-only";

import type { QueryParams } from "next-sanity";
import { getSanityReadClient } from "./client.ts";

type ContentType = "course" | "lesson" | "instructor" | "category";

export function sanityFetch<const Query extends string>({
  query,
  params = {},
  types,
}: {
  query: Query;
  params?: QueryParams;
  types: readonly ContentType[];
}) {
  return getSanityReadClient().fetch(query, params, {
    cache: "force-cache",
    next: {
      revalidate: 60,
      tags: ["vertex:content", ...types.map((type) => `vertex:${type}`)],
    },
  });
}
