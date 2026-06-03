const { html } = require('./helpers/setup');

describe('CSS Variables and Theming', () => {
  test('defines required CSS custom properties in :root', () => {
    const requiredVars = [
      '--bg', '--card', '--text', '--subtle', '--muted',
      '--line', '--link', '--chip', '--chip-text',
      '--shadow', '--soft-shadow', '--radius'
    ];
    requiredVars.forEach(varName => {
      expect(html).toContain(varName);
    });
  });

  test('--bg uses a light background color', () => {
    const match = html.match(/--bg:\s*([^;]+);/);
    expect(match).not.toBeNull();
    expect(match[1].trim()).toBe('#f5f5f7');
  });

  test('--link uses a recognizable link color', () => {
    const match = html.match(/--link:\s*([^;]+);/);
    expect(match).not.toBeNull();
    expect(match[1].trim()).toBe('#0066cc');
  });

  test('--radius is defined for consistent border-radius', () => {
    const match = html.match(/--radius:\s*([^;]+);/);
    expect(match).not.toBeNull();
    expect(match[1].trim()).toBe('24px');
  });

  test('body uses CSS variables for styling', () => {
    expect(html).toMatch(/color:\s*var\(--text\)/);
  });

  test('card class uses CSS variables for background and border-radius', () => {
    expect(html).toMatch(/\.card\s*\{[^}]*background:\s*var\(--card\)/s);
    expect(html).toMatch(/border-radius:\s*var\(--radius\)/);
  });

  test('contains scroll-behavior: smooth for anchor navigation', () => {
    expect(html).toMatch(/scroll-behavior:\s*smooth/);
  });

  test('uses box-sizing: border-box universally', () => {
    expect(html).toMatch(/\*\s*\{[^}]*box-sizing:\s*border-box/s);
  });

  test('body uses system font stack', () => {
    expect(html).toMatch(/font-family:.*-apple-system.*BlinkMacSystemFont/);
  });

  test('link hover states are defined', () => {
    expect(html).toMatch(/\.pill-link:hover/);
    expect(html).toMatch(/\.nav-links a:hover/);
  });
});
