import { describe, it, expect, afterEach } from 'vitest';
import { render } from 'preact';
import { App } from '../src/ui/App';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<App />', () => {
  it('renders the product heading', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    render(<App />, host);

    const h1 = host.querySelector('h1');
    expect(h1?.textContent).toBe('GiroCode Generator');
  });

  it('states the client-side privacy guarantee', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    render(<App />, host);

    expect(host.textContent).toContain('never leave this device');
  });
});
