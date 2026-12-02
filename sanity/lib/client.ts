import "server-only";

import { createClient } from "next-sanity";
import { apiVersion, getSanityTarget } from "../env.ts";
import { getSanityReadToken } from "./token.ts";

let client: ReturnType<typeof createClient> | undefined;

export function getSanityReadClient() {
  if (client) return client;

  const token = getSanityReadToken();

  client = createClient({
    ...getSanityTarget(),
    apiVersion,
    token,
    useCdn: false,
    perspective: "published",
  });
  return client;
}
