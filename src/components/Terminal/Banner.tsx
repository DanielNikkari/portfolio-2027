import { useMemo } from 'react';
import { CONTACT, EXPERIENCE, NAME } from '../../data/cv';
import { detectBrowser } from './browser';
import { LOGO_SIZE, logoPixels } from './logos';
import { yearsProfessional } from './profile';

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

  const intro = [
    { label: 'From', value: CONTACT.city },
    { label: 'Years of experience', value: yearsProfessional() },
    { label: 'Currently at', value: EXPERIENCE[0].company },
  ];

  return (
    <div className="banner">
      <svg
        aria-hidden="true"
        className="banner-art"
        viewBox={`0 0 ${LOGO_SIZE} ${LOGO_SIZE}`}
        shapeRendering="crispEdges"
      >
        {pixels.map(({ x, y, fill }) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />
        ))}
      </svg>
      <div className="banner-details">
        <div className="banner-intro">
          <div className="out-strong">{NAME}</div>
          {intro.map(({ label, value }) => (
            <div key={label}>
              <span className="out-muted">{label}: </span>
              {value}
            </div>
          ))}
        </div>
        <ul className="banner-info" aria-hidden="true">
          {info.map((label, i) => (
            <li key={i}>
              <span className="banner-bullet" style={{ background: BULLET_COLORS[i] }} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
