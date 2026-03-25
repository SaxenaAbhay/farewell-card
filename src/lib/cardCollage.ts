export type CollageSegment =
  | { type: "text"; body: string }
  | { type: "image"; src: string };

/** Split note into paragraphs, then interleave with photos (text, photo, text, photo, …). */
export function buildInterleavedCollage(note: string, photos: string[]): CollageSegment[] {
  const trimmed = note.trim();
  const paragraphs =
    trimmed.length === 0
      ? []
      : trimmed
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);

  const paras = paragraphs.length > 0 ? paragraphs : trimmed ? [trimmed] : [];
  const out: CollageSegment[] = [];
  let pi = 0;
  let ph = 0;
  while (pi < paras.length || ph < photos.length) {
    if (pi < paras.length) {
      out.push({ type: "text", body: paras[pi] });
      pi += 1;
    }
    if (ph < photos.length) {
      out.push({ type: "image", src: photos[ph] });
      ph += 1;
    }
  }
  return out;
}

export function chunkCollageSegments(
  segments: CollageSegment[],
  chunkSize: number,
): CollageSegment[][] {
  if (segments.length === 0) {
    return [];
  }
  const chunks: CollageSegment[][] = [];
  for (let i = 0; i < segments.length; i += chunkSize) {
    chunks.push(segments.slice(i, i + chunkSize));
  }
  return chunks;
}
