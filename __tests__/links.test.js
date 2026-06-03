const { getDocument } = require('./helpers/setup');

describe('Link Validation', () => {
  let doc;

  beforeEach(() => {
    doc = getDocument();
  });

  test('all anchor tags have non-empty href attributes', () => {
    const anchors = doc.querySelectorAll('a[href]');
    expect(anchors.length).toBeGreaterThan(0);
    anchors.forEach(a => {
      const href = a.getAttribute('href');
      expect(href.trim().length).toBeGreaterThan(0);
    });
  });

  test('internal navigation links point to existing section IDs', () => {
    const navLinks = doc.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
      const targetId = link.getAttribute('href').slice(1);
      const target = doc.getElementById(targetId);
      expect(target).not.toBeNull();
    });
  });

  test('email links use mailto: protocol', () => {
    const emailLinks = doc.querySelectorAll('a[href*="@"]');
    emailLinks.forEach(link => {
      expect(link.getAttribute('href')).toMatch(/^mailto:/);
    });
  });

  test('DOI links use correct doi.org format', () => {
    const doiLinks = doc.querySelectorAll('a[href*="doi.org"]');
    expect(doiLinks.length).toBeGreaterThan(0);
    doiLinks.forEach(link => {
      const href = link.getAttribute('href');
      expect(href).toMatch(/^https:\/\/doi\.org\/10\.\d+\//);
    });
  });

  test('pill-links have correct CSS class', () => {
    const pillLinks = doc.querySelectorAll('.pill-link');
    expect(pillLinks.length).toBeGreaterThan(0);
    pillLinks.forEach(link => {
      expect(link.tagName.toLowerCase()).toBe('a');
    });
  });

  test('mini-links are properly structured', () => {
    const miniLinks = doc.querySelectorAll('.mini-link');
    expect(miniLinks.length).toBeGreaterThan(0);
  });

  test('no links have empty text content', () => {
    const links = doc.querySelectorAll('a[href^="http"], a[href^="mailto"]');
    links.forEach(link => {
      expect(link.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  test('all image src paths are valid relative paths or URLs', () => {
    const images = doc.querySelectorAll('img');
    images.forEach(img => {
      const src = img.getAttribute('src');
      expect(src).toBeTruthy();
      expect(src).toMatch(/^(assets\/|https?:\/\/)/);
    });
  });
});
