const { getDocument, html } = require('./helpers/setup');

describe('Responsive Design', () => {
  let doc;

  beforeEach(() => {
    doc = getDocument();
  });

  test('viewport meta tag is present with correct content', () => {
    const viewport = doc.querySelector('meta[name="viewport"]');
    expect(viewport).not.toBeNull();
    const content = viewport.getAttribute('content');
    expect(content).toContain('width=device-width');
    expect(content).toContain('initial-scale=1.0');
  });

  test('CSS contains media query for tablets (max-width: 900px)', () => {
    expect(html).toMatch(/@media\s*\(\s*max-width:\s*900px\s*\)/);
  });

  test('CSS contains media query for mobile (max-width: 820px)', () => {
    expect(html).toMatch(/@media\s*\(\s*max-width:\s*820px\s*\)/);
  });

  test('CSS contains media query for small mobile (max-width: 560px)', () => {
    expect(html).toMatch(/@media\s*\(\s*max-width:\s*560px\s*\)/);
  });

  test('project-grid switches to single column on tablets', () => {
    const tabletMediaMatch = html.match(
      /@media\s*\(\s*max-width:\s*900px\s*\)\s*\{([\s\S]*?)\n\s*\}/
    );
    expect(tabletMediaMatch).not.toBeNull();
    expect(tabletMediaMatch[1]).toContain('grid-template-columns: 1fr');
  });

  test('hero section uses grid layout', () => {
    expect(html).toMatch(/\.hero\s*\{[^}]*grid-template-columns/s);
  });

  test('publication-card uses grid layout', () => {
    expect(html).toMatch(/\.publication-card\s*\{[^}]*grid-template-columns/s);
  });

  test('mobile layout hides top-nav', () => {
    const mobileMedia = html.match(
      /@media\s*\(\s*max-width:\s*820px\s*\)\s*\{([\s\S]*?)\n\s{4}\}/
    );
    expect(mobileMedia).not.toBeNull();
    expect(mobileMedia[1]).toContain('.top-nav');
    expect(mobileMedia[1]).toContain('display: none');
  });

  test('container uses max-width for centered layout', () => {
    expect(html).toMatch(/\.container\s*\{[^}]*max-width:\s*1080px/s);
  });

  test('flex-wrap is used for responsive link layouts', () => {
    expect(html).toMatch(/\.links\s*\{[^}]*flex-wrap:\s*wrap/s);
  });
});
