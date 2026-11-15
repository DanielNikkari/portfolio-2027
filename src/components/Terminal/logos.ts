import type { BrowserId } from './browser';

/** Grid size of every logo; coordinates are pixel centres relative to the middle. */
export const LOGO_SIZE = 17;
const R = 7.5;

type Pixel = (dx: number, dy: number) => string | null;

const dist = (dx: number, dy: number) => Math.hypot(dx, dy);
const angle = (dx: number, dy: number) => (Math.atan2(dy, dx) * 180) / Math.PI;

const chrome: Pixel = (dx, dy) => {
  const r = dist(dx, dy);
  if (r > R) return null;
  if (r <= 2.6) return '#4285f4';
  if (r <= 3.8) return '#ffffff';
  const a = angle(dx, dy);
  if (a > -150 && a <= -30) return '#ea4335';
  if (a > -30 && a <= 90) return '#fbbc04';
  return '#34a853';
};

const safari: Pixel = (dx, dy) => {
  const r = dist(dx, dy);
  if (r > R) return null;
  if (r > R - 1) return '#e8eef7';
  const along = (dx - dy) / Math.SQRT2; // distance along the needle's axis
  const across = Math.abs(dx + dy) / Math.SQRT2;
  if (across <= 1.1 && Math.abs(along) <= 5.5) return along > 0 ? '#ff3b30' : '#ffffff';
  return '#1b7cf0';
};

const hex = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);

const mix = (c1: string, c2: string, t: number) => {
  const out = [0, 1, 2].map((i) => Math.round(hex(c1, i) + (hex(c2, i) - hex(c1, i)) * t));
  return `#${out.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

/** Body colour from orange at the top to magenta at the bottom. */
const FIREFOX_BODY: [number, string][] = [
  [-8, '#fbae3c'],
  [-3, '#f7923a'],
  [1, '#f4703f'],
  [4, '#e94a58'],
  [8, '#cc2f72'],
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const firefox: Pixel = (dx, dy) => {
  const r = dist(dx, dy);
  if (r > R) return null;
  const toBall = dist(dx, dy - 0.2);
  // Fox head: snout tapering in from the left, with a chin under it
  const snout = dx > -6 && dx < -0.5 && dy > -2 + (dx < -4.5 ? 0.7 : 0) && dy < -0.7;
  const chin = dx > -4.6 && dx < -2.4 && dy >= -0.7 && dy < 0.6;
  if (snout || chin) return '#fbb842';
  if (toBall > 3.7 && toBall <= 4.7 && dx > 2 && dy > -1 && dy < 3.5) return '#f6c84a'; // tail
  if (toBall <= 3.7) return dy < -1.5 ? '#9a4fe0' : '#7f46dc';
  // Ears: lighter orange tips above the snout
  if (dy < -3.5 && dy > -6.2 && dx > -2.8 && dx < -2.8 + (6.2 + dy) * 0.9) return '#fcb94a';
  const i = FIREFOX_BODY.findIndex(([stop]) => stop > dy);
  const [y0, c0] = FIREFOX_BODY[Math.max(0, i - 1)];
  const [y1, c1] = FIREFOX_BODY[i < 0 ? FIREFOX_BODY.length - 1 : i];
  const body = i <= 0 ? c0 : mix(c0, c1, clamp01((dy - y0) / (y1 - y0)));
  // Yellow flame sweeping down the right side, fading out towards the bottom
  const flame = dx > 0.5 && dy < -1 ? 1 : clamp01((dx - 1 - Math.max(0, dy) * 0.9) / 4);
  return mix(body, '#f8d24c', flame);
};

const edge: Pixel = (dx, dy) => {
  const r = dist(dx, dy);
  if (r > R) return null;
  const toHole = dist(dx, dy - 0.3);
  if (toHole <= 2.2) return null; // the "eye" of the e
  if (dx > 0.5 && dy > 1.8 && dy < 3.5) return null; // opening towards the lower right
  if ((toHole <= 4 && dy > -1 && dx < 0.5) || (dx >= 0.5 && dy >= 3.5 && dy <= 4.8))
    return '#1f4e8c';
  if (((dx < 0.8 || dy > 2) && ((dx + 2.5) / 5.4) ** 2 + ((dy - 1) / 4.6) ** 2 <= 1) || dy > 4.8)
    return '#3a78d4';
  const t = dx * 0.8 - dy * 0.3;
  return t > 3.4 ? '#86d96c' : t > 0.8 ? '#5dbdb0' : '#5fb4e9';
};

const opera: Pixel = (dx, dy) => {
  const r = dist(dx, dy);
  if (r > R) return null;
  const inEllipse = (dx / 2.6) ** 2 + (dy / 5) ** 2 <= 1;
  return inEllipse ? null : '#ff1b2d';
};

const brave: Pixel = (dx, dy) => {
  if (dy < -R || dy > R) return null;
  const half = dy < 3 ? 7 - Math.max(0, -dy - 5) * 2 : 7 - (dy - 3) * 1.3;
  if (Math.abs(dx) > half) return null;
  if (Math.abs(dx) <= 1 && dy >= 1 && dy <= 5) return '#ffe1d6';
  return '#fb542b';
};

const unknown: Pixel = (dx, dy) => {
  const r = dist(dx, dy);
  if (r > R) return null;
  const line = Math.abs(dx) < 0.6 || Math.abs(dy) < 0.6 || Math.abs(r - 4.5) < 0.6;
  return line ? '#d7e6ff' : '#3b82c4';
};

const LOGOS: Record<BrowserId, Pixel> = {
  chrome,
  safari,
  firefox,
  edge,
  opera,
  brave,
  unknown,
};

export interface LogoPixel {
  x: number;
  y: number;
  fill: string;
}

export function logoPixels(id: BrowserId): LogoPixel[] {
  const pixels: LogoPixel[] = [];
  const mid = (LOGO_SIZE - 1) / 2;
  for (let y = 0; y < LOGO_SIZE; y++) {
    for (let x = 0; x < LOGO_SIZE; x++) {
      const fill = LOGOS[id](x - mid, y - mid);
      if (fill) pixels.push({ x, y, fill });
    }
  }
  return pixels;
}
