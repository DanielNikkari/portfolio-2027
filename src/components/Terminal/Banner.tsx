import { useMemo } from 'react';
import { detectBrowser } from './browser';
import { LOGO_SIZE, logoPixels } from './logos';

const BULLET_COLORS = ['#e0716a', '#f0c36b', '#cfd36b', '#86c9b4', '#7eb4e0'];

export function Banner() {
  const browser = useMemo(() => detectBrowser(), []);
  const pixels = useMemo(() => logoPixels(browser.id), [browser.id]);

  const info = [
    `${browser.name} ${browser.version}`.trim(),
    browser.os,
    browser.engine,
    browser.display,
    browser.language,
  ];

  return (
    <div className="banner" aria-hidden="true">
      <svg
        className="banner-art"
        viewBox={`0 0 ${LOGO_SIZE} ${LOGO_SIZE}`}
        shapeRendering="crispEdges"
      >
        {pixels.map(({ x, y, fill }) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />
        ))}
      </svg>
      <ul className="banner-info">
        {info.map((label, i) => (
          <li key={i}>
            <span className="banner-bullet" style={{ background: BULLET_COLORS[i] }} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
