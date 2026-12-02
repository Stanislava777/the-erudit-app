import { querySchema, type SearchCard } from "@/lib/search/contracts";
import { expandWithContext } from "@/lib/search/context";
import { keywords } from "@/lib/search/keywords";
import { retrieve, type Ranked } from "@/lib/search/retrieve";

function sorted(rows: Ranked[]): SearchCard[] {
  const best = new Map<string, Ranked>();
  for (const row of rows) {
    const previous = best.get(row.card.id);
    if (!previous || row.score > previous.score) best.set(row.card.id, row);
  }
  return [...best.values()].sort((a, b) => b.score - a.score
    || a.card.course.title.localeCompare(b.card.course.title)
    || a.card.moduleNumber - b.card.moduleNumber
    || a.card.lessonNumber - b.card.lessonNumber
    || a.card.id.localeCompare(b.card.id)).map(row => row.card);
}

export function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse(url.searchParams.get("q"));
  if (!parsed.success || url.searchParams.getAll("q").length !== 1) {
    return Response.json({ error: "Enter a search term of up to 160 characters." }, { status: 400 });
  }
  const query = parsed.data;
  const abort = new AbortController();
  const signal = AbortSignal.any([request.signal, abort.signal]);
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: unknown) => {
        if (!signal.aborted) controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      };
      try {
        const words = keywords(query);
        const base = await retrieve(words, AbortSignal.any([signal, AbortSignal.timeout(7000)]));
        send({ type: "results", cards: sorted(base) });
        if (words.length && !signal.aborted) {
          const extra = (await expandWithContext(query, signal)).filter(word => !words.includes(word));
          if (extra.length && !signal.aborted) {
            const expanded = await retrieve(extra, AbortSignal.any([signal, AbortSignal.timeout(4000)])).catch(() => []);
            send({ type: "results", cards: sorted([...base, ...expanded.map(row => ({ ...row, score: row.score - 25 }))]) });
          }
        }
        send({ type: "done" });
      } catch {
        send({ type: "error" });
      } finally {
        if (!abort.signal.aborted) controller.close();
      }
    },
    cancel() { abort.abort(); },
  });
  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}
