const { getDocument } = require('./helpers/setup');

describe('Accessibility', () => {
  let doc;

  beforeEach(() => {
    doc = getDocument();
  });

  test('all img elements have alt attributes', () => {
    const images = doc.querySelectorAll('img');
    expect(images.length).toBeGreaterThan(0);
    images.forEach(img => {
      expect(img.hasAttribute('alt')).toBe(true);
      expect(img.getAttribute('alt').trim().length).toBeGreaterThan(0);
    });
  });

  test('html element has a lang attribute', () => {
    expect(doc.documentElement.hasAttribute('lang')).toBe(true);
    expect(doc.documentElement.lang.length).toBeGreaterThan(0);
  });

  test('page has exactly one h1 element', () => {
    const h1s = doc.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
  });

  test('heading hierarchy is correct (no skipped levels)', () => {
    const headings = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let lastLevel = 0;
    headings.forEach(heading => {
      const level = parseInt(heading.tagName[1], 10);
      // heading level should not jump by more than 1
      expect(level - lastLevel).toBeLessThanOrEqual(1);
      lastLevel = level;
    });
  });

  test('navigation uses semantic nav element', () => {
    const nav = doc.querySelector('nav');
    expect(nav).not.toBeNull();
  });

  test('main content uses semantic main element', () => {
    const main = doc.querySelector('main');
    expect(main).not.toBeNull();
  });

  test('footer uses semantic footer element', () => {
    const footer = doc.querySelector('footer');
    expect(footer).not.toBeNull();
  });

  test('sections use semantic section elements', () => {
    const sections = doc.querySelectorAll('section');
    expect(sections.length).toBeGreaterThanOrEqual(4);
  });

  test('profile photo has descriptive alt text', () => {
    const profileImg = doc.querySelector('.profile-photo');
    expect(profileImg).not.toBeNull();
    expect(profileImg.getAttribute('alt')).toMatch(/photo|profile|portrait/i);
  });

  test('publication cover images have alt text', () => {
    const covers = doc.querySelectorAll('.publication-cover');
    expect(covers.length).toBeGreaterThan(0);
    covers.forEach(img => {
      expect(img.getAttribute('alt').trim().length).toBeGreaterThan(0);
    });
  });

  test('external links open in new tab with target="_blank"', () => {
    const externalLinks = doc.querySelectorAll('a[href^="http"]');
    externalLinks.forEach(link => {
      expect(link.getAttribute('target')).toBe('_blank');
    });
  });
});
