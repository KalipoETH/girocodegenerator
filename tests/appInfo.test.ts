import { describe, it, expect } from 'vitest';
import { APP_NAME, buildInfo } from '../src/lib/appInfo';

describe('appInfo', () => {
  it('exposes the product name', () => {
    expect(APP_NAME).toBe('GiroCode Generator');
  });

  it('returns a non-empty build version', () => {
    const info = buildInfo();
    expect(typeof info.version).toBe('string');
    expect(info.version.length).toBeGreaterThan(0);
  });
});
