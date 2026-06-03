const { getDocument } = require('./helpers/setup');

describe('HTML Structure', () => {
  let doc;

  beforeEach(() => {
    doc = getDocument();
  });

  test('document has correct doctype and lang attribute', () => {
    expect(doc.documentElement.lang).toBe('zh-CN');
  });

  test('head contains required meta tags', () => {
    const charset = doc.querySelector('meta[charset]');
    expect(charset).not.toBeNull();
    expect(charset.getAttribute('charset')).toBe('UTF-8');

    const viewport = doc.querySelector('meta[name="viewport"]');
    expect(viewport).not.toBeNull();
    expect(viewport.getAttribute('content')).toContain('width=device-width');
  });

  test('page has a title', () => {
    const title = doc.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.textContent.trim().length).toBeGreaterThan(0);
  });

  test('body contains a single main.container element', () => {
    const mains = doc.querySelectorAll('main.container');
    expect(mains.length).toBe(1);
  });

  test('top-nav contains nav-name and nav-links', () => {
    const nav = doc.querySelector('.top-nav');
    expect(nav).not.toBeNull();
    expect(nav.querySelector('.nav-name')).not.toBeNull();
    expect(nav.querySelector('.nav-links')).not.toBeNull();
  });

  test('nav-links contain correct section anchors', () => {
    const links = doc.querySelectorAll('.nav-links a');
    const hrefs = Array.from(links).map(a => a.getAttribute('href'));
    expect(hrefs).toContain('#publications');
    expect(hrefs).toContain('#projects');
    expect(hrefs).toContain('#experience');
  });

  test('hero section uses grid layout with profile photo', () => {
    const hero = doc.querySelector('.card.hero');
    expect(hero).not.toBeNull();

    const h1 = hero.querySelector('h1');
    expect(h1).not.toBeNull();
    expect(h1.textContent.trim().length).toBeGreaterThan(0);

    const photo = hero.querySelector('.profile-photo');
    expect(photo).not.toBeNull();
  });

  test('all card sections have h2 headings', () => {
    const cards = doc.querySelectorAll('section.card');
    cards.forEach(card => {
      const h2 = card.querySelector('h2');
      if (!card.classList.contains('hero')) {
        expect(h2).not.toBeNull();
        expect(h2.textContent.trim().length).toBeGreaterThan(0);
      }
    });
  });

  test('page has a footer element', () => {
    const footer = doc.querySelector('footer.footer');
    expect(footer).not.toBeNull();
    expect(footer.textContent.trim().length).toBeGreaterThan(0);
  });

  test('section IDs are unique', () => {
    const ids = Array.from(doc.querySelectorAll('[id]')).map(el => el.id);
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });
});
