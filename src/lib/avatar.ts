/** Warm pastel avatar backgrounds from the design. Text on them is always the dark ink. */
const PALETTE = [
  "#F2B880",
  "#C9D8B6",
  "#E8C1C5",
  "#BFD3E6",
  "#F1D58A",
  "#D7C4E8",
  "#F3C9A8",
  "#B9DCD2",
] as const;

/** Stable per member: derived from the id, so a name change keeps the colour. */
export function avatarColor(id: string): string {
  let hash = 0;
  for (const char of id) {
    hash = (hash * 31 + char.charCodeAt(0)) | 0;
  }
  return PALETTE[Math.abs(hash) % PALETTE.length] ?? PALETTE[0];
}
