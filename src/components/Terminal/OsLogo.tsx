import { OS_PATHS } from './osPaths';

export function OsLogo({ os }: { os: string }) {
  const common = { className: 'os-logo', viewBox: '0 0 24 24', 'aria-hidden': true } as const;

  if (os === 'Windows') {
    return (
      <svg {...common}>
        <path
          d="M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z"
          fill="currentColor"
        />
      </svg>
    );
  }

  const path =
    os === 'macOS' || os === 'iOS'
      ? OS_PATHS.apple
      : os === 'Android'
        ? OS_PATHS.android
        : os === 'Linux' || os === 'ChromeOS'
          ? OS_PATHS.linux
          : null;

  if (!path) return null;
  return (
    <svg {...common}>
      <path d={path} fill="currentColor" />
    </svg>
  );
}
