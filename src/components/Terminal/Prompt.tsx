import { detectBrowser } from './browser';
import { Icon, type IconName } from './Icon';
import { OsLogo } from './OsLogo';
import { LOCATION, yearsProfessional } from './profile';

const { os: OS } = detectBrowser();

interface Segment {
  color: string;
  text: string;
  icon?: IconName | 'os';
}

export function Prompt({ time }: { time: string }) {
  const segments: Segment[] = [
    { color: '#ee9ab2', text: 'daniel_nikkari', icon: 'os' },
    { color: '#f4b995', text: '…/portfolio-2027' },
    { color: '#f7e4b5', text: LOCATION, icon: 'pin' },
    { color: '#a8e0a0', text: `${yearsProfessional()}y professional`, icon: 'code' },
    { color: '#b4bcf5', text: time, icon: 'clock' },
  ];
  return (
    <span className="prompt">
      <span className="segments">
        {segments.map(({ color, text, icon }, i) => (
          <span
            key={i}
            className="segment"
            style={{ '--c': color, zIndex: segments.length - i } as React.CSSProperties}
          >
            {icon === 'os' ? <OsLogo os={OS} /> : icon && <Icon name={icon} />}
            {text}
          </span>
        ))}
      </span>
      <span className="prompt-tail">❯</span>
    </span>
  );
}
