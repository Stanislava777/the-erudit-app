import "server-only";

import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

import { getSanityTarget } from "../env.ts";

export const urlFor = (source: SanityImageSource) =>
  createImageUrlBuilder(getSanityTarget()).image(source);
