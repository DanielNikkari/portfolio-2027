import { OS_PATHS } from './osPaths';

export function OsLogo({ os }: { os: string }) {
  const common = { className: 'os-logo', viewBox: '0 0 24 24', 'aria-hidden': true } as const;

  if (os === 'Windows') {
    return (
      <svg {...common}>
        <path
          d="M2 3.5 10.5 2.3v8.2H2zM11.7 2.1 22 .7v9.8H11.7zM2 11.5h8.5v8.2L2 18.5zM11.7 11.5H22v11.8l-10.3-1.4z"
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
