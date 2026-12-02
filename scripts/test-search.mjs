import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { evaluate, parse } from "groq-js";
import { querySchema, lessonHref, searchEvent } from "../lib/search/contracts.ts";
import { keywords, specificity } from "../lib/search/keywords.ts";
import { momentQuery, patternParams } from "../lib/search/retrieve.ts";
import { embedUrl } from "../lib/search/youtube.ts";
import { captionChunks, extractChapters } from "./seed/index-video-moments.mjs";

test("validates searches and weighs specific title matches above generic notes", () => {
  assert.equal(querySchema.safeParse(" ".repeat(20)).success, false);
  assert.equal(querySchema.safeParse("x".repeat(161)).success, false);
  const words = keywords("How do I use cross-validation for training?");
  assert.deepEqual(words, ["cross", "validation", "training"]);
  assert(specificity(words, "Cross validation for training") > specificity(words, "Model training", "Compare cross validation options"));
});

test("uses a published chapter before a matching transcript chunk and only projects matching text", async () => {
  const dataset = [
    { _type: "video", url: "with-chapter", chapters: [{ startSeconds: 11, label: "Testing" }, { startSeconds: 20, label: "intro" }], chunks: [{ startSeconds: 7, text: "testing also happens here" }] },
    { _type: "video", url: "caption-only", chapters: [{ startSeconds: 11, label: "intro" }], chunks: [{ startSeconds: 9, text: "testing here" }, { startSeconds: 20, text: "unrelated" }] },
    { _type: "video", url: "no-match", chapters: [{ startSeconds: 0, label: "intro" }], chunks: [] },
  ];
  assert.deepEqual(await (await evaluate(parse(momentQuery), { dataset, params: patternParams(["testing"]) })).get(), [
    { url: "with-chapter", moments: [{ startSeconds: 11, text: "Testing" }] },
    { url: "caption-only", moments: [{ startSeconds: 9, text: "testing here" }] },
  ]);
});

test("keeps embed host fixed and ignores malformed or out-of-range start values", () => {
  const watch = "https://www.youtube.com/watch?v=SqcY0GlETPk";
  assert.equal(embedUrl(watch, "3044", 4804), "https://www.youtube-nocookie.com/embed/SqcY0GlETPk?start=3044");
  assert.equal(embedUrl(watch, "4804", 4804), "https://www.youtube-nocookie.com/embed/SqcY0GlETPk");
  assert.equal(embedUrl(watch, ["2", "3"], 4804), "https://www.youtube-nocookie.com/embed/SqcY0GlETPk");
  assert.equal(embedUrl("https://www.youtube.com.example.org/watch?v=SqcY0GlETPk", "3", 4804), null);
  assert.equal(lessonHref("react", "props", 0), "/courses/react/lessons/props?start=0");
  assert.equal(searchEvent.safeParse({ type: "results", cards: [{ startSeconds: 123 }] }).success, false);
});

test("imports publisher chapters and accepts only timed, bounded authorized captions", async () => {
  const url = "https://www.youtube.com/watch?v=SqcY0GlETPk";
  const markdown = `# [React Tutorial](${url})\n**Visibility**: Public\n## Description\n00:00 Intro\n1:23 Components\n2:05 Lists\n\n## Transcript\n3:50 Not a chapter`;
  assert.deepEqual(extractChapters(markdown, { watchUrl: url, durationSeconds: 300 }).map(row => row.startSeconds), [0, 83, 125]);
  assert.deepEqual(extractChapters(markdown.replace("Public", "Unlisted"), { watchUrl: url, durationSeconds: 300 }), []);
  assert.throws(() => captionChunks([{ startSeconds: -1, text: "No" }], 300), /Invalid caption/);
  assert.deepEqual(captionChunks([{ startSeconds: 1, text: "  Words here  " }], 300), [
    { _type: "chunk", _key: "chunk-0", startSeconds: 1, text: "Words here" },
  ]);
  const snapshot = (await readFile(new URL("./seed/video-index.ndjson", import.meta.url), "utf8")).trim().split("\n").map(JSON.parse);
  assert.equal(new Set(snapshot.map(video => video.providerId)).size, snapshot.length);
  assert(snapshot.some(video => video.providerId === "SqcY0GlETPk" && video.chapters.some(chapter => chapter.startSeconds === 3044)));
  assert(snapshot.every(video => video.chunks.length === 0));
});
