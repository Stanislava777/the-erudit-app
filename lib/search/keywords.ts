const stop = new Set("a an and are can could do for from how i in is it me of on or please show that the to use what when where which with would about learn find teach".split(" "));
export const MAX_KEYWORDS = 8;

export function keywords(query: string) {
  const tokens = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  return [...new Set(tokens.filter(word => word.length > 1 && !stop.has(word)))].slice(0, MAX_KEYWORDS);
}

export function specificity(words: string[], title: string, text = "") {
  const normalizedTitle = title.toLowerCase();
  const normalizedText = text.toLowerCase();
  const titleWords: string[] = normalizedTitle.match(/[\p{L}\p{N}]+/gu) ?? [];
  const textWords = normalizedText.match(/[\p{L}\p{N}]+/gu) ?? [];
  const phrase = words.join(" ");
  return (phrase && normalizedTitle.includes(phrase) ? 20 : 0)
    + words.reduce((score, word) => score
      + (titleWords.includes(word) ? 8 : titleWords.some(token => token.startsWith(word)) ? 5 : 0)
      + (textWords.some(token => token.startsWith(word)) ? 2 : 0), 0);
}
