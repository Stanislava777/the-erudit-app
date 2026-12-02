import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { fileURLToPath } from "node:url";

const linePattern = /^(?:[^\p{L}\d(]{0,12})\(?(\d+(?::\d{2}){1,2})\)?\s+[-–—⏩️\s]*(\S.*)$/u;

export function extractChapters(markdown, { watchUrl, durationSeconds }) {
  const [header, tail] = markdown.split(/(?:^|\n)## Description\s*\r?\n/);
  if (!header.includes(`](${watchUrl})`) || !header.includes("**Visibility**: Public") || !tail) return [];
  const description = tail.split(/\n## /, 1)[0];
  const chapters = [];
  for (const line of description.split(/\r?\n/)) {
    const parsed = line.trim().match(linePattern);
    if (!parsed) continue;
    const [, time, label] = parsed;
    const parts = time.split(":").map(Number);
    if (parts.slice(1).some(part => part >= 60)) continue;
    const startSeconds = parts.reduce((total, part) => total * 60 + part, 0);
    if (startSeconds >= durationSeconds || label.length > 200) continue;
    if (!chapters.length && startSeconds !== 0) continue;
    if (chapters.length && startSeconds <= chapters.at(-1).startSeconds) break;
    chapters.push({ _type: "chapter", _key: `chapter-${startSeconds}`, startSeconds, label });
  }
  return chapters.length >= 3 ? chapters : [];
}

export function captionChunks(data, duration) {
  if (!Array.isArray(data)) throw new Error("Caption sidecar must contain an array of timed, authorized text chunks");
  return data.map(({ startSeconds, text }, index) => {
    const trimmed = typeof text === "string" ? text.trim().replace(/\s+/g, " ") : "";
    if (!Number.isInteger(startSeconds) || startSeconds < 0 || startSeconds >= duration || !trimmed || trimmed.length > 400) {
      throw new Error(`Invalid caption at index ${index}`);
    }
    return { _type: "chunk", _key: `chunk-${index}`, startSeconds, text: trimmed };
  }).sort((a, b) => a.startSeconds - b.startSeconds);
}

async function optionalRead(path) {
  try { return await readFile(path, "utf8"); }
  catch (error) { if (error.code === "ENOENT") return ""; throw error; }
}

async function main() {
  const { values } = parseArgs({ options: {
    descriptions: { type: "string" }, captions: { type: "string" }, output: { type: "string" },
  } });
  if ((!values.descriptions && !values.captions) || !values.output) {
    throw new Error("Usage: node scripts/seed/index-video-moments.mjs [--descriptions <folder>] [--captions <folder>] --output <file>");
  }
  const { videos } = JSON.parse(await readFile(new URL("./videos.json", import.meta.url), "utf8"));
  const documents = [];
  for (const video of videos) {
    const { id, watchUrl, durationSeconds } = video;
    if (!/^[\w-]{11}$/.test(id) || watchUrl !== `https://www.youtube.com/watch?v=${id}`) throw new Error("Invalid source video");
    const description = values.descriptions ? await optionalRead(resolve(values.descriptions, `${id}.md`)) : "";
    const captions = values.captions ? await optionalRead(resolve(values.captions, `${id}.json`)) : "";
    const chapters = extractChapters(description, video);
    const chunks = captions ? captionChunks(JSON.parse(captions), durationSeconds) : [];
    if (chapters.length || chunks.length) {
      documents.push({ _id: `vertex-video.youtube.${id}`, _type: "video", providerId: id, url: watchUrl, chapters, chunks });
    } else {
      console.log(`Skipped ${id}: no verified markers or authorized captions`);
    }
  }
  if (!documents.length) throw new Error("No verified moments found; nothing written");
  await writeFile(values.output, `${documents.map(doc => JSON.stringify(doc)).join("\n")}\n`, { flag: "wx" });
  const count = field => documents.reduce((sum, doc) => sum + doc[field].length, 0);
  console.log(`Indexed ${documents.length}/${videos.length} videos: ${count("chapters")} chapters and ${count("chunks")} caption chunks.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
