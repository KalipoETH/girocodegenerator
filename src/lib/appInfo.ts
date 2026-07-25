export const APP_NAME = 'GiroCode Generator';

export interface BuildInfo {
  version: string;
}

/**
 * Returns build metadata surfaced in the UI. `__APP_VERSION__` is injected by
 * Vite at build time (see vite.config.ts define); falls back to 'dev' locally.
 */
export function buildInfo(): BuildInfo {
  const version =
    typeof __APP_VERSION__ === 'string' && __APP_VERSION__.length > 0 ? __APP_VERSION__ : 'dev';
  return { version };
}
