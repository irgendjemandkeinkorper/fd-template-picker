export const SUPPORT_GUIDES = Object.freeze([
  ['showcase', 'Showcase', 'Gold accents, compact cards and cinema navigation.'],
  ['reel', 'Reel', 'Printed menus, editorial occasions and subscriber benefits.'],
  ['neon', 'Neon', 'Dark teal panels, ticket cards and a tiled menu.'],
  ['cameo', 'Cameo', 'Paper collage, postcards and tilted membership cards.'],
  ['metropolis', 'Metropolis', 'Orderly packages, product grids and tier comparisons.'],
  ['encore', 'Encore', 'Numbered navigation, price-led menus and graphic ledgers.'],
  ['splice', 'Splice', 'Poster typography, diagonal panels and alternating tiles.'],
  ['prologue', 'Prologue', 'Framed invitations, soft tints and a letter-style form.'],
  ['pause', 'Pause', 'Quiet numbered rows, generous space and fine dividers.'],
].map(([id, name, description]) => Object.freeze({ id, name, description })));

export function renderDocumentation() {
  const node = (tag, className, text) => {
    const element = document.createElement(tag);
    element.className = className;
    if (text) element.textContent = text;
    return element;
  };
  const section = node('section', 'template-hub documentation');
  const heading = node('h1', '', 'Template documentation');
  heading.id = 'documentationTitle'; heading.tabIndex = -1;
  section.append(node('p', 'eyebrow', 'For the Activation team'), heading,
    node('p', 'documentation-intro', 'Step-by-step instructions for updating the template sites in INDY. Read Start here first, then the guide for the template you are working on.'));
  const start = node('article', 'documentation-card documentation-card--start');
  const startLink = node('a', 'button button--primary', 'Read Start here');
  startLink.href = 'support/start-here.html';
  start.append(node('h2', '', 'Start here'), node('p', '', 'For everyone on the Activation team: finding the right site, films and showtimes, menus, colours, publishing safely and what never to click.'), startLink);
  section.append(start);
  const grid = node('div', 'documentation-grid');
  for (const guide of SUPPORT_GUIDES) {
    const card = node('article', `documentation-card documentation-card--${guide.id}`);
    const link = node('a', 'button button--secondary', `Read ${guide.name} guide`);
    link.href = `support/${guide.id}.html`;
    card.append(node('h2', '', guide.name), node('p', '', guide.description), link);
    grid.append(card);
  }
  section.append(grid, node('p', 'documentation-note', 'Each guide lists the exact pages, sections and IDs for its demo site, read from live INDY on December 3, 2026.'));
  return section;
}
