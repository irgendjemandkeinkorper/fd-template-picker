import { DEMO_DESIGN_NAMES } from './names.mjs';

export const HUB_DATA_URL = './data/template-hub.json';

const INITIAL_VARIANT_IDS = Object.freeze([
  'variant-a-circuit', 'variant-b-rep', 'variant-c-late',
  'variant-d-odd', 'variant-e-grid', 'variant-f-concrete',
  'variant-g-cut', 'variant-h-storybook', 'variant-i-ma',
]);

// Templates shown on the Templates tab that are not part of the A-I build catalog
// (they have no section-by-section options). Each one is pinned to its demo host.
const ADDITIONAL_TEMPLATES = Object.freeze({
  resonant: Object.freeze({
    displayName: 'Resonant',
    homepageUrl: 'https://resonant-indy-consumer.netlify.app/',
    previewPages: Object.freeze(['now-playing/', 'rewards/']),
  }),
});

function requireText(value, field) {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`Missing Hub ${field}`);
  return value.trim();
}

function currentSourceUrl(variant, sourceOrigin) {
  const url = new URL(requireText(variant.sourceUrl, 'source URL'));
  if (url.protocol !== 'https:' || url.origin !== sourceOrigin) throw new Error('Hub source URL does not match the catalog');
  return url.href;
}

function thumbnailFor(catalog, template, displayName) {
  const preview = template.demoSite?.preview;
  if (template.demoSite?.status === 'published-display-only' && preview) {
    if (!/^screenshots\/demos\/(?:[a-z-]+-desktop|components\/[a-z-]+-hero)\.jpg$/.test(preview.image)
      || !/^[a-f0-9]{64}$/.test(preview.imageSha256 ?? '')
      || !preview.reviewedAt || !(preview.width > 0 && preview.height > 0)) {
      throw new Error('Hub demo preview must be a reviewed local screenshot');
    }
    // A stitched capture of the whole demo (homepage, Food & Drink, Membership) is preferred over the hero clip.
    const pagePreview = template.demoSite?.pagePreview;
    if (pagePreview) {
      if (!/^screenshots\/demos\/[a-z-]+-page\.jpg$/.test(pagePreview.image)
        || !/^[a-f0-9]{64}$/.test(pagePreview.imageSha256 ?? '')
        || !pagePreview.reviewedAt || !(pagePreview.width > 0 && pagePreview.height > 0)) {
        throw new Error('Hub page preview must be a reviewed local screenshot');
      }
      return {
        src: `${pagePreview.image}?v=${pagePreview.imageSha256.slice(0, 12)}`,
        alt: `${displayName} demo: homepage, food and drink page and membership page`,
        width: pagePreview.width, height: pagePreview.height,
        slotId: 'page', sourceOptionId: null, scrollable: true,
      };
    }
    return {
      src: `${preview.image}?v=${preview.imageSha256.slice(0, 12)}`,
      alt: `${displayName} homepage with a native showtimes hero`,
      width: preview.width, height: preview.height,
      slotId: 'hero', sourceOptionId: null,
    };
  }
  const slot = catalog.slots?.find((entry) => entry.id === template.thumbnailSlotId);
  const option = slot?.options?.find((entry) => entry.variant === template.id);
  if (!option || option.captureStatus !== 'captured-live' || option.visualReview?.status !== 'passed') {
    throw new Error(`No reviewed Hub thumbnail for ${template.id}`);
  }
  const path = requireText(option.image, 'thumbnail');
  if (!/^screenshots\/[a-z0-9/_.-]+\.jpg$/i.test(path) || path.split('/').includes('..')) {
    throw new Error('Hub thumbnail must be a catalog screenshot');
  }
  const version = option.visualReview.imageSha256?.slice(0, 12) ?? option.capture?.capturedAt;
  return {
    src: `${path}${version ? `?v=${encodeURIComponent(version)}` : ''}`,
    alt: `${displayName} ${slot.label.toLowerCase()} preview`,
    width: option.width,
    height: option.height,
    sourceOptionId: option.id,
    slotId: slot.id,
  };
}

function verifiedDemo(template, displayName) {
  const demo = template.demoSite ?? {};
  if (demo.status === 'published-display-only') {
    const expected = template.id === 'variant-a-circuit' ? 'https://template-showcase-demo-indy-consumer.netlify.app/' : `https://template-${displayName.toLowerCase()}-indy-consumer.netlify.app/`;
    if (demo.homepageUrl !== expected || demo.showcaseUrl !== null
      || demo.verification?.desktop !== 'passed' || demo.verification?.phone !== 'passed'
      || !demo.verification?.checkedAt || !demo.preview
      || demo.preview.sourceUrl !== `${expected}${template.id}/`) {
      throw new Error('Dedicated Hub demos require matching published desktop and phone evidence');
    }
    return { status: demo.status, homepageUrl: expected, showcaseUrl: null };
  }
  if (!['not-provisioned', 'shell-provisioned'].includes(demo.status)
    || demo.homepageUrl !== null || demo.showcaseUrl !== null) {
    throw new Error('Unverified demo Site URLs must not be exposed by the Hub');
  }
  return { status: demo.status, homepageUrl: null, showcaseUrl: null };
}

function additionalTemplate(template, pinned, displayName, letter, nameStatus) {
  const demo = template.demoSite ?? {};
  const preview = demo.pagePreview;
  if (demo.status !== 'published-display-only' || demo.homepageUrl !== pinned.homepageUrl || demo.showcaseUrl !== null
    || demo.verification?.desktop !== 'passed' || demo.verification?.phone !== 'passed' || !demo.verification?.checkedAt) {
    throw new Error('Additional Hub demos require matching published desktop and phone evidence');
  }
  if (!preview || !/^screenshots\/demos\/[a-z-]+-page\.jpg$/.test(preview.image)
    || !/^[a-f0-9]{64}$/.test(preview.imageSha256 ?? '')
    || !preview.reviewedAt || !(preview.width > 0 && preview.height > 0)) {
    throw new Error('Hub page preview must be a reviewed local screenshot');
  }
  const expectedSources = [pinned.homepageUrl, ...pinned.previewPages.map((page) => `${pinned.homepageUrl}${page}`)];
  if (JSON.stringify(preview.sourceUrls) !== JSON.stringify(expectedSources)) throw new Error('Hub page preview must come from the reviewed demo pages');
  return {
    id: template.id,
    letter,
    displayName,
    nameStatus,
    currentLabel: displayName,
    description: requireText(template.description, 'description'),
    sourceUrl: pinned.homepageUrl,
    sourceLinkLabel: 'View demo ↗',
    thumbnail: {
      src: `${preview.image}?v=${preview.imageSha256.slice(0, 12)}`,
      alt: `${displayName} demo: homepage, now playing page and rewards page`,
      width: preview.width, height: preview.height,
      slotId: 'page', sourceOptionId: null, scrollable: true,
    },
    demoSiteStatus: demo.status,
    homepageUrl: pinned.homepageUrl,
    showcaseUrl: null,
  };
}

// This is a read-only catalog view. It neither normalizes nor saves picker choices.
export function createTemplateHubModel(catalog, data) {
  if (data?.schema !== 'fd-template-hub/v1' || !Array.isArray(data.templates)) throw new Error('Unsupported Hub data');
  const source = new URL(requireText(catalog?.source, 'catalog source'));
  const catalogVariants = new Map((catalog.variants ?? []).map((variant) => [variant.id, variant]));
  const dataById = new Map();
  const extras = [];
  for (const template of data.templates) {
    if (ADDITIONAL_TEMPLATES[template?.id] && !extras.some((extra) => extra.id === template.id)) { extras.push(template); continue; }
    if (!INITIAL_VARIANT_IDS.includes(template.id) || dataById.has(template.id)) throw new Error('Hub must contain A–I once each');
    dataById.set(template.id, template);
  }
  if (dataById.size !== INITIAL_VARIANT_IDS.length) throw new Error('Hub must contain all nine initial templates');
  const displayNames = new Set();
  const templates = INITIAL_VARIANT_IDS.map((id, index) => {
    const template = dataById.get(id);
    const variant = catalogVariants.get(id);
    if (!variant) throw new Error(`Hub source missing from catalog: ${id}`);
    const displayName = requireText(template.displayName, 'display name');
    if (!/^[A-Za-z]+$/.test(displayName) || displayNames.has(displayName.toLowerCase())) throw new Error('Hub names must be distinct single words');
    if (displayName !== DEMO_DESIGN_NAMES[id]) throw new Error('Hub display name must match the approved cinema design name');
    displayNames.add(displayName.toLowerCase());
    const demo = verifiedDemo(template, displayName);
    const currentLabel = displayName;
    return {
      id,
      letter: String.fromCharCode(65 + index),
      displayName,
      nameStatus: data.nameStatus,
      currentLabel,
      description: requireText(template.description, 'description'),
      sourceUrl: currentSourceUrl(variant, source.origin),
      sourceLinkLabel: demo.homepageUrl ? 'View demo ↗' : 'View current demo ↗',
      thumbnail: thumbnailFor(catalog, template, displayName),
      demoSiteStatus: demo.status,
      homepageUrl: demo.homepageUrl,
      showcaseUrl: demo.showcaseUrl,
    };
  });
  extras.forEach((template, index) => {
    const pinned = ADDITIONAL_TEMPLATES[template.id];
    const displayName = requireText(template.displayName, 'display name');
    if (displayName !== pinned.displayName || displayNames.has(displayName.toLowerCase())) throw new Error('Hub display name must match the approved cinema design name');
    displayNames.add(displayName.toLowerCase());
    templates.push(additionalTemplate(template, pinned, displayName, String.fromCharCode(65 + INITIAL_VARIANT_IDS.length + index), data.nameStatus));
  });
  return {
    title: requireText(data.title, 'title'),
    description: requireText(data.description, 'description'),
    notice: requireText(data.notice, 'notice'),
    nameStatus: data.nameStatus,
    scope: data.scope,
    templates,
  };
}

export function renderTemplateHub(catalog, data, { document: ownerDocument = globalThis.document } = {}) {
  if (!ownerDocument?.createElement) throw new Error('A document is required to render the Hub');
  const model = createTemplateHubModel(catalog, data);
  const element = (tag, className, text) => {
    const node = ownerDocument.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const root = element('section', 'template-hub');
  root.setAttribute('aria-labelledby', 'templateHubTitle');
  const intro = element('div', 'hub-intro');
  const heading = element('h1', '', model.title);
  heading.id = 'templateHubTitle';
  heading.tabIndex = -1;
  intro.append(heading, element('p', '', model.description));
  root.append(intro, element('p', 'hub-notice', 'Demo images keep their original colors. Showtimes are display-only.'));
  const grid = element('div', 'hub-grid');
  grid.setAttribute('role', 'list');
  for (const template of model.templates) {
    const card = element('article', 'hub-card');
    card.setAttribute('role', 'listitem');
    const image = element('img', 'hub-card__image');
    image.src = template.thumbnail.src;
    image.alt = template.thumbnail.alt;
    image.width = template.thumbnail.width;
    image.height = template.thumbnail.height;
    image.loading = 'lazy';
    image.decoding = 'async';
    let media = image;
    if (template.thumbnail.scrollable) {
      // Tall previews scroll inside a fixed-height frame; the frame is focusable so keyboards can scroll it too.
      media = element('div', 'hub-card__scroller');
      media.tabIndex = 0;
      media.setAttribute('role', 'region');
      media.setAttribute('aria-label', `${template.displayName} preview. Scroll to see more of the demo.`);
      const hint = element('span', 'hub-card__hint', 'Scroll to see more');
      hint.setAttribute('aria-hidden', 'true');
      media.append(image, hint);
    }
    image.addEventListener('error', () => {
      media.replaceWith(element('p', 'hub-card__status', 'The image is unavailable. You can still open the current demo.'));
    }, { once: true });
    const body = element('div', 'hub-card__body');
    const title = element('h2', 'hub-card__title', template.displayName);
    title.id = `hub-${template.id}`;
    card.setAttribute('aria-labelledby', title.id);
    const actions = element('div', 'hub-card__actions');
    const demoLink = element('a', 'hub-card__link', template.sourceLinkLabel);
    demoLink.href = template.homepageUrl ?? template.sourceUrl;
    demoLink.target = '_blank';
    demoLink.rel = 'noopener noreferrer';
    demoLink.setAttribute('aria-label', `View ${template.displayName} demo in a new tab`);
    actions.append(demoLink);
    body.append(
      title,
      element('p', 'hub-card__description', template.description),
      actions,
    );
    card.append(media, body);
    grid.append(card);
  }
  root.append(grid);
  return root;
}
