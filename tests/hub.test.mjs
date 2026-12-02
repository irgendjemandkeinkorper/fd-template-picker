import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { createTemplateHubModel, renderTemplateHub } from '../hub.mjs';

const catalog = JSON.parse(fs.readFileSync(new URL('../catalog.json', import.meta.url), 'utf8'));
const data = JSON.parse(fs.readFileSync(new URL('../data/template-hub.json', import.meta.url), 'utf8'));

class TestNode {
  constructor(tag) { this.tag = tag; this.children = []; this.attributes = {}; this.ownText = ''; }
  set textContent(value) { this.ownText = String(value); }
  get textContent() { return [this.ownText, ...this.children.map(child => child.textContent)].join(' '); }
  append(...nodes) { this.children.push(...nodes); }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener() {}
}
const document = { createElement: tag => new TestNode(tag) };
const descendants = node => [node, ...node.children.flatMap(descendants)];

test('Hub preserves the approved A–I mapping and reviewed catalog sources without mutating inputs', () => {
  const snapshot = JSON.stringify({ catalog, data });
  const model = createTemplateHubModel(catalog, data);
  assert.deepEqual(model.templates.map(template => template.id), catalog.variants.slice(0, 9).map(variant => variant.id));
  assert.deepEqual(model.templates.map(template => template.displayName), [
    'Showcase', 'Reel', 'Neon', 'Cameo', 'Metropolis', 'Encore', 'Splice', 'Prologue', 'Pause',
  ]);
  for (const template of model.templates) {
    assert.equal(template.sourceUrl, catalog.variants.find(variant => variant.id === template.id).sourceUrl);
    assert.ok(fs.existsSync(new URL(`../${template.thumbnail.src.split('?')[0]}`, import.meta.url)));
  }
  assert.equal(model.templates.find(template => template.letter === 'F').thumbnail.slotId, 'page');
  assert.equal(JSON.stringify({ catalog, data }), snapshot);
});

test('a provisioned empty shell stays internal and cannot become an advertised Hub demo', () => {
  const held = structuredClone(data);
  held.templates[0].demoSite = { status: 'shell-provisioned', homepageUrl: null, showcaseUrl: null };
  const model = createTemplateHubModel(catalog, held);
  const showcase = model.templates.find(template => template.letter === 'A');
  assert.equal(showcase.demoSiteStatus, 'shell-provisioned');
  assert.equal(showcase.homepageUrl, null);
  assert.equal(showcase.showcaseUrl, null);
  const heldUrl = 'https://template-showcase-indy-consumer.netlify.app/';
  assert.notEqual(showcase.sourceUrl, heldUrl);
  for (const field of ['homepageUrl', 'showcaseUrl']) {
    const unready = structuredClone(held);
    unready.templates[0].demoSite[field] = heldUrl;
    assert.throws(() => createTemplateHubModel(catalog, unready), /Unverified demo Site URLs/);
  }
  const root = renderTemplateHub(catalog, held, { document });
  const links = descendants(root).filter(node => node.tag === 'a');
  assert.equal(links.length, 9);
  assert.deepEqual(links.map(link => link.href), model.templates.map(template => template.homepageUrl ?? template.sourceUrl));
  assert.ok(links.every(link => link.target === '_blank' && link.rel === 'noopener noreferrer'));
  assert.equal(links.filter(link => link.textContent.trim() === 'View demo ↗').length, 8);
  assert.doesNotMatch(root.textContent, /shell|provision|404|103|183|pending|approved|source demo/i);
  assert.ok(root.textContent.includes('Demo images keep their original colors.'));
});

test('dedicated demos require exact hosts, both viewport checks and reviewed screenshot bytes', () => {
  const model = createTemplateHubModel(catalog, data);
  for (const template of model.templates) {
    assert.equal(template.demoSiteStatus, 'published-display-only');
    assert.equal(template.homepageUrl, template.letter === 'A' ? 'https://template-showcase-demo-indy-consumer.netlify.app/' : `https://template-${template.displayName.toLowerCase()}-indy-consumer.netlify.app/`);
    assert.equal(template.showcaseUrl, null);
    assert.match(template.thumbnail.src, /^screenshots\/demos\//);
    const source = data.templates.find(item => item.id === template.id);
    assert.equal(source.demoSite.verification.desktop, 'passed');
    assert.equal(source.demoSite.verification.phone, 'passed');
    const bytes = fs.readFileSync(new URL(`../${source.demoSite.preview.image}`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), source.demoSite.preview.imageSha256);
  }
  for (const mutate of [
    item => { item.demoSite.homepageUrl = 'https://unverified.example/'; },
    item => { item.demoSite.verification.phone = 'pending'; },
    item => { item.demoSite.showcaseUrl = item.demoSite.homepageUrl; },
    item => { delete item.demoSite.preview; },
    item => { item.demoSite.preview.image = '../outside.jpg'; },
  ]) {
    const invalid = structuredClone(data);
    mutate(invalid.templates[1]);
    assert.throws(() => createTemplateHubModel(catalog, invalid), /require|reviewed/);
  }
});

test('Hub refuses extra designs and foreign source links rather than silently showing them', () => {
  const extra = structuredClone(data);
  extra.templates.push({ id: 'variant-j-box-office' });
  assert.throws(() => createTemplateHubModel(catalog, extra), /A–I/);
  const foreign = structuredClone(catalog);
  foreign.variants[0].sourceUrl = 'https://unverified.example/';
  assert.throws(() => createTemplateHubModel(foreign, data), /does not match the catalog/);
});

test('tall stitched page previews are reviewed local captures that scroll inside the card', () => {
  const model = createTemplateHubModel(catalog, data);
  for (const template of model.templates) {
    const source = data.templates.find(item => item.id === template.id).demoSite.pagePreview;
    assert.match(template.thumbnail.src, /^screenshots\/demos\/[a-z]+-page\.jpg\?v=[a-f0-9]{12}$/);
    assert.equal(template.thumbnail.scrollable, true);
    assert.ok(source.height > source.width * 2, `${template.displayName} preview should show more than the hero`);
    assert.deepEqual(source.sourceUrls.slice(1), [`${template.homepageUrl}food-drink/`, `${template.homepageUrl}membership/`]);
    const bytes = fs.readFileSync(new URL(`../${source.image}`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), source.imageSha256);
  }
  const root = renderTemplateHub(catalog, data, { document });
  const scrollers = descendants(root).filter(node => node.className === 'hub-card__scroller');
  assert.equal(scrollers.length, 9);
  assert.ok(scrollers.every(node => node.tabIndex === 0 && node.attributes.role === 'region' && /Scroll/.test(node.attributes['aria-label'])));
  for (const mutate of [
    item => { item.demoSite.pagePreview.image = '../outside.jpg'; },
    item => { item.demoSite.pagePreview.imageSha256 = 'nope'; },
    item => { delete item.demoSite.pagePreview.reviewedAt; },
  ]) {
    const invalid = structuredClone(data);
    mutate(invalid.templates[4]);
    assert.throws(() => createTemplateHubModel(catalog, invalid), /reviewed/);
  }
  const fallback = structuredClone(data);
  delete fallback.templates[0].demoSite.pagePreview;
  assert.equal(createTemplateHubModel(catalog, fallback).templates[0].thumbnail.slotId, 'hero');
});
