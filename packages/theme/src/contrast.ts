// The lowest contrast WCAG AA allows for normal-size text.
export const MINIMUM_CONTRAST = 4.5;

function luminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrast(first: string, second: string): number {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

// Rounds down where rounding up would show a color just short of the guideline as meeting it.
export function formatContrast(ratio: number): string {
  const rounded = ratio.toFixed(2);
  return ratio < MINIMUM_CONTRAST && Number(rounded) >= MINIMUM_CONTRAST
    ? (Math.floor(ratio * 100) / 100).toFixed(2)
    : rounded;
}
