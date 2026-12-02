const idPattern = /^[\w-]{11}$/;
const watchHosts = new Set(["youtube.com", "www.youtube.com", "m.youtube.com"]);

export function youtubeId(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    const id = url.hostname === "youtu.be" ? url.pathname.slice(1)
      : watchHosts.has(url.hostname) && url.pathname === "/watch" ? url.searchParams.get("v")
      : null;
    return id && idPattern.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function embedUrl(value: string, start: string | string[] | undefined, duration: number | null) {
  const id = youtubeId(value);
  if (!id) return null;
  const url = new URL(`https://www.youtube-nocookie.com/embed/${id}`);
  if (typeof start === "string" && /^\d{1,9}$/.test(start) && duration && Number(start) < duration) {
    url.searchParams.set("start", String(Number(start)));
  }
  return url.href;
}
