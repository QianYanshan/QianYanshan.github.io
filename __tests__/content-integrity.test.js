const { getDocument } = require('./helpers/setup');

describe('Content Integrity', () => {
  let doc;

  beforeEach(() => {
    doc = getDocument();
  });

  test('hero section displays correct name', () => {
    const h1 = doc.querySelector('h1');
    expect(h1.textContent.trim()).toBe('Yanshan Qian');
  });

  test('nav-name matches hero name', () => {
    const navName = doc.querySelector('.nav-name');
    const h1 = doc.querySelector('h1');
    expect(navName.textContent.trim()).toBe(h1.textContent.trim());
  });

  test('publications section exists and has entries', () => {
    const section = doc.querySelector('#publications');
    expect(section).not.toBeNull();
    const pubs = section.querySelectorAll('.publication-card');
    expect(pubs.length).toBeGreaterThanOrEqual(1);
  });

  test('each publication has title, authors, and highlight', () => {
    const pubs = doc.querySelectorAll('.publication-card');
    pubs.forEach(pub => {
      expect(pub.querySelector('.item-title')).not.toBeNull();
      expect(pub.querySelector('.authors')).not.toBeNull();
      expect(pub.querySelector('.highlight')).not.toBeNull();
    });
  });

  test('author name is highlighted with .me class in publications', () => {
    const meSpans = doc.querySelectorAll('.publication-card .me');
    expect(meSpans.length).toBeGreaterThan(0);
    meSpans.forEach(span => {
      expect(span.textContent).toMatch(/Qian/);
    });
  });

  test('publications have tags', () => {
    const pubs = doc.querySelectorAll('.publication-card');
    pubs.forEach(pub => {
      const tags = pub.querySelectorAll('.tag');
      expect(tags.length).toBeGreaterThanOrEqual(1);
    });
  });

  test('projects section exists and has entries', () => {
    const section = doc.querySelector('#projects');
    expect(section).not.toBeNull();
    const projects = section.querySelectorAll('.project-card');
    expect(projects.length).toBeGreaterThanOrEqual(1);
  });

  test('each project has title and description', () => {
    const mainProjects = doc.querySelectorAll('.project-grid > .project-card');
    mainProjects.forEach(project => {
      expect(project.querySelector('.project-title')).not.toBeNull();
      expect(project.querySelector('.project-desc')).not.toBeNull();
    });
  });

  test('experience section exists with timeline items', () => {
    const section = doc.querySelector('#experience');
    expect(section).not.toBeNull();
    const items = section.querySelectorAll('.timeline-item');
    expect(items.length).toBeGreaterThanOrEqual(1);
  });

  test('timeline items have time and title', () => {
    const items = doc.querySelectorAll('.timeline-item');
    items.forEach(item => {
      expect(item.querySelector('.timeline-time')).not.toBeNull();
      expect(item.querySelector('.timeline-title')).not.toBeNull();
    });
  });

  test('awards section exists and has award chips', () => {
    const awardList = doc.querySelector('.award-list');
    expect(awardList).not.toBeNull();
    const chips = doc.querySelectorAll('.award-chip');
    expect(chips.length).toBeGreaterThanOrEqual(1);
  });

  test('skills section exists with note cards', () => {
    const section = doc.querySelector('#notes');
    expect(section).not.toBeNull();
    const cards = section.querySelectorAll('.note-card');
    expect(cards.length).toBeGreaterThanOrEqual(1);
  });

  test('each note card has h3 heading and content', () => {
    const cards = doc.querySelectorAll('.note-card');
    cards.forEach(card => {
      expect(card.querySelector('h3')).not.toBeNull();
      const content = card.querySelector('.post-list') || card.querySelector('.section-note');
      expect(content).not.toBeNull();
    });
  });

  test('details/summary elements exist for expandable content', () => {
    const details = doc.querySelectorAll('details');
    expect(details.length).toBeGreaterThanOrEqual(1);
    details.forEach(d => {
      expect(d.querySelector('summary')).not.toBeNull();
    });
  });

  test('footer contains copyright information', () => {
    const footer = doc.querySelector('footer');
    expect(footer.textContent).toMatch(/©|copyright/i);
  });

  test('email link is present', () => {
    const emailLink = doc.querySelector('a[href^="mailto:"]');
    expect(emailLink).not.toBeNull();
    expect(emailLink.getAttribute('href')).toMatch(/mailto:.+@.+/);
  });

  test('school logos reference correct assets', () => {
    const logos = doc.querySelectorAll('.school-logo');
    expect(logos.length).toBeGreaterThanOrEqual(1);
    logos.forEach(logo => {
      expect(logo.getAttribute('src')).toMatch(/^assets\/university-logo-\d+\.png$/);
    });
  });

  test('publication covers reference correct assets', () => {
    const covers = doc.querySelectorAll('.publication-cover');
    expect(covers.length).toBeGreaterThanOrEqual(1);
    covers.forEach(cover => {
      expect(cover.getAttribute('src')).toMatch(/^assets\/pub-\d+\.jpg$/);
    });
  });
});
