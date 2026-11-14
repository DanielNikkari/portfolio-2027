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

const firefox: Pixel = (dx, dy) => {
  const r = dist(dx, dy);
  if (r > R) return null;
  if (dist(dx - 1.5, dy - 1.5) <= 5) return '#5b2bc9';
  return dy < -3 ? '#ffc933' : dy < 2 ? '#ff8a3d' : '#ff4f6b';
};

const edge: Pixel = (dx, dy) => {
  const r = dist(dx, dy);
  if (r > R) return null;
  if (dist(dx - 2.5, dy - 1.5) <= 2.7) return null;
  if (dy > 3) return '#1b6fd1';
  if (r > R - 1.6 && dx < 0) return '#32c28d';
  return '#38b6f0';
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
