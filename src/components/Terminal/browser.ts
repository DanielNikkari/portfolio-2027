export type BrowserId = 'chrome' | 'firefox' | 'safari' | 'edge' | 'opera' | 'brave' | 'unknown';

export interface BrowserInfo {
  id: BrowserId;
  name: string;
  version: string;
  engine: string;
  /** The JavaScript runtime that ships with the engine. */
  runtime: string;
  os: string;
  display: string;
  language: string;
}

interface NavigatorWithBrave extends Navigator {
  brave?: unknown;
}

const major = (ua: string, pattern: RegExp) => ua.match(pattern)?.[1] ?? '';

function detectOs(ua: string): string {
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/CrOS/i.test(ua)) return 'ChromeOS';
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Mac/i.test(ua)) return 'macOS';
  if (/Linux|X11/i.test(ua)) return 'Linux';
  return 'Unknown OS';
}

export function detectBrowser(nav: NavigatorWithBrave = navigator): BrowserInfo {
  const ua = nav.userAgent;
  let id: BrowserId = 'unknown';
  let name = 'Unknown browser';
  let version = '';

  if (/Edg(e|A|iOS)?\//.test(ua)) {
    [id, name, version] = ['edge', 'Edge', major(ua, /Edg(?:e|A|iOS)?\/(\d+)/)];
  } else if (/OPR\/|Opera/.test(ua)) {
    [id, name, version] = ['opera', 'Opera', major(ua, /OPR\/(\d+)/)];
  } else if (/Firefox\/|FxiOS\//.test(ua)) {
    [id, name, version] = ['firefox', 'Firefox', major(ua, /(?:Firefox|FxiOS)\/(\d+)/)];
  } else if (/Chrome\/|CriOS\//.test(ua)) {
    const brave = nav.brave !== undefined;
    [id, name, version] = [
      brave ? 'brave' : 'chrome',
      brave ? 'Brave' : 'Chrome',
      major(ua, /(?:Chrome|CriOS)\/(\d+)/),
    ];
  } else if (/Safari\//.test(ua)) {
    [id, name, version] = ['safari', 'Safari', major(ua, /Version\/(\d+)/)];
  }

  const engine =
    id === 'firefox'
      ? 'Gecko'
      : id === 'safari' || /iPhone|iPad|iPod/.test(ua)
        ? 'WebKit'
        : 'Blink';

  const runtimes: Record<string, string> = {
    Gecko: 'SpiderMonkey',
    WebKit: 'JavaScriptCore',
    Blink: 'V8',
  };

  return {
    id,
    name,
    version,
    engine: id === 'unknown' ? 'Unknown engine' : engine,
    runtime: id === 'unknown' ? 'Unknown runtime' : runtimes[engine],
    os: detectOs(ua),
    display: `${screen.width}x${screen.height}`,
    language: nav.language,
  };
}
