/**
 * Decorative receipt barcode: deterministic bar widths from a seed (FNV-1a +
 * xorshift), so a receipt looks the same on every build. Shared by Receipt and
 * DigestReceipt.
 */
export interface Barcode {
  bars: { x: number; w: number }[];
  span: number;
}

export function barcode(seed: string, width = 196): Barcode {
  let h = 0x811c9dc5;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 0xffffffff;
  };
  const bars: { x: number; w: number }[] = [];
  for (let x = 0; x < width;) {
    const w = 1 + Math.floor(rand() * 3);
    bars.push({ x, w });
    x += w + 1 + Math.floor(rand() * 2);
  }
  const last = bars[bars.length - 1];
  return { bars, span: last ? last.x + last.w : 0 };
}
