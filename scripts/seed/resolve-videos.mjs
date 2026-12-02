import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { rename, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { lessons } from "./content.mjs";

const exec = promisify(execFile);
const youtube = "https://www.youtube.com";
const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;
const output = new URL("./videos.json", import.meta.url);

export async function writeAtomic(file, body) {
  const target = fileURLToPath(file);
  const temp = `${target}.${randomUUID()}.tmp`;
  try {
    await writeFile(temp, body, { flag: "wx" });
    await rename(temp, target);
  } finally {
    await rm(temp, { force: true });
  }
}

export function watchUrl(id) {
  if (!videoIdPattern.test(id)) throw new Error(`Invalid YouTube video ID: ${id}`);
  return `${youtube}/watch?v=${id}`;
}

export function readWatchMetadata(markdown, id) {
  if (typeof markdown !== "string") throw new Error("Missing watch-page metadata");
  // Only trust the video extractor's header, not its description or transcript.
  const header = markdown.split(/\r?\n## /, 1)[0].split(/\r?\n/).map((line) => line.trim());
  if (!header.some((line) => line.startsWith("# [") && line.endsWith(`](${watchUrl(id)})`))) {
    throw new Error("The watch page did not identify the expected video");
  }
  if (!header.includes("**Visibility**: Public")) {
    throw new Error("The watch page did not confirm public visibility");
  }
  const author = header.map((line) => line.match(/^\*\*Uploaded by\*\*: \[(.+)\]\(https:\/\/www\.youtube\.com\/[^)]+\)$/)).find(Boolean)?.[1];
  const length = header.map((line) => line.match(/^\*\*Length\*\*:\s*(\d+(?::\d{2}){1,2})\s*$/)).find(Boolean)?.[1];
  const parts = length?.split(":").map(Number);
  if (!author || !parts || parts.slice(1).some((part) => part > 59)) throw new Error("Missing or invalid uploader/duration");
  const durationSeconds = parts.reduce((total, value) => total * 60 + value, 0);
  if (!Number.isSafeInteger(durationSeconds) || durationSeconds < 1) throw new Error("Duration must be a positive number of seconds");
  return { author, durationSeconds };
}

export function assertSnapshotVideo(video) {
  const id = video?.id;
  if (typeof id !== "string" || video.watchUrl !== watchUrl(id)
    || video.embedUrl !== `${youtube}/embed/${id}`
    || typeof video.title !== "string" || !video.title.trim()
    || typeof video.channel !== "string" || !video.channel.trim()
    || !Number.isSafeInteger(video.durationSeconds) || video.durationSeconds < 1) {
    throw new Error(`Invalid resolved video metadata: ${id ?? "(missing ID)"}`);
  }
}

async function fetchWatchMetadata(id) {
  const scrape = async (url) => {
    const { stdout } = await exec("firecrawl", ["scrape", url, "--format", "markdown,links", "--only-main-content", "--max-age", "0"], {
      timeout: 60_000,
      maxBuffer: 8 * 1024 * 1024,
    });
    return readWatchMetadata(JSON.parse(stdout).markdown, id);
  };
  try {
    return await scrape(`https://youtu.be/${id}`);
  } catch (error) {
    if (error.code === "ENOENT") throw error;
    return scrape(watchUrl(id));
  }
}

async function fetchVideo(id) {
  const url = watchUrl(id);
  const params = new URLSearchParams({ url, format: "json" });
  const fetchEmbed = async () => {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await fetch(`${youtube}/oembed?${params}`, { signal: AbortSignal.timeout(20_000), redirect: "error" });
      } catch (error) {
        if (attempt === 1) throw new Error(`YouTube oEmbed network error: ${error.message}`);
      }
    }
  };
  const [{ author, durationSeconds }, response] = await Promise.all([
    fetchWatchMetadata(id),
    fetchEmbed(),
  ]);
  if (!response.ok) throw new Error(`YouTube oEmbed returned HTTP ${response.status}`);
  const embed = await response.json();
  const iframe = typeof embed.html === "string" ? embed.html.match(/<iframe\b[^>]*\bsrc="([^"]+)"/i)?.[1] : undefined;
  if (embed.type !== "video" || !iframe || typeof embed.author_name !== "string"
    || embed.author_name.trim() !== author.trim()) {
    throw new Error("The provider embed or publisher did not match the watch page");
  }
  const embedUrl = new URL(iframe);
  if (embedUrl.origin !== youtube || embedUrl.pathname !== `/embed/${id}`) throw new Error("Unexpected YouTube embed URL");
  const video = { id, watchUrl: url, embedUrl: `${embedUrl.origin}${embedUrl.pathname}`, title: embed.title, channel: embed.author_name, durationSeconds };
  assertSnapshotVideo(video);
  return video;
}

async function main() {
  if (process.argv.length !== 2) throw new Error("Usage: node scripts/seed/resolve-videos.mjs");
  const ids = lessons.map(({ videoId }) => videoId);
  ids.forEach(watchUrl);
  if (!ids.length || new Set(ids).size !== ids.length) throw new Error("Each seed lesson must have its own YouTube video");
  const videos = [];
  for (let i = 0; i < ids.length; i += 2) {
    videos.push(...await Promise.all(ids.slice(i, i + 2).map(async (id) => {
      try {
        return await fetchVideo(id);
      } catch (error) {
        if (error.code === "ENOENT") throw new Error("Firecrawl CLI was not found. See scripts/seed/README.md.");
        const detail = Object.hasOwn(error, "cmd") ? "Firecrawl scrape failed; check CLI authentication and video availability" : error.message;
        throw new Error(`${id}: ${detail}`);
      }
    })));
  }
  await writeAtomic(output, `${JSON.stringify({ version: 1, videos }, null, 2)}\n`);
  console.log(`Resolved ${videos.length} public videos; wrote scripts/seed/videos.json.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => { console.error(error.message); process.exitCode = 1; });
}
