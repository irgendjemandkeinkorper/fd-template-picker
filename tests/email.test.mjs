import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { configFingerprint, canonicalJson } from '../email.mjs';

function loadScript() {
  const props = new Map(), mail = [];
  const ctx = {
    console: { error() {} },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
      computeDigest: (_a, text) => [...createHash('sha256').update(text, 'utf8').digest()].map((b) => (b > 127 ? b - 256 : b)),
      formatDate: () => '2026-12-02',
      newBlob: (data, type, name) => ({ data, type, name }),
    },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props.get(k) ?? null, setProperty: (k, v) => props.set(k, v) }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    MailApp: { sendEmail: (m) => mail.push(m) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (t) => ({ setMimeType: () => JSON.parse(t) }) },
  };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(new URL('../apps-script/Code.gs', import.meta.url), 'utf8'), ctx);
  return { ctx, props, mail, post: (body) => ctx.doPost({ postData: { contents: JSON.stringify(body) } }) };
}

const brief = (over = {}) => ({
  schema: 'x', project: 'Debrie Theatres', notes: '', exportedAt: new Date().toISOString(), buildContract: {},
  palette: { roles: { primary: '#aa00ff', text: '#ffffff' } }, typography: { heading: 'Fraunces', body: 'Outfit' },
  sections: [{ slot: 'hero', optionId: 'hero-a', included: true, note: '' }, { slot: 'footer', optionId: 'footer-b', included: true, note: '' }],
  ...over,
});

test('browser and Apps Script compute the same config fingerprint', async () => {
  const { ctx } = loadScript();
  for (const b of [brief(), brief({ project: 'Café Ünïcode ✨', notes: 'Line 1\nLine 2' })]) assert.equal(ctx.configFingerprint(b), await configFingerprint(b));
});

test('fingerprint ignores timestamps, key order and project case but not choices', async () => {
  const a = await configFingerprint(brief({ exportedAt: '2026-01-01T00:00:00Z' }));
  assert.equal(a, await configFingerprint(brief({ exportedAt: '2026-12-31T00:00:00Z', project: ' debrie theatres ' })));
  assert.equal(a, await configFingerprint(brief({ typography: { body: 'Outfit', heading: 'Fraunces' } })));
  assert.notEqual(a, await configFingerprint(brief({ sections: [{ slot: 'hero', optionId: 'hero-b', included: true }] })));
  assert.equal(canonicalJson({ b: 1, a: [2, { d: null, c: 'x' }] }), '{"a":[2,{"c":"x","d":null}],"b":1}');
});

test('one email per config, attached as JSON', () => {
  const s = loadScript();
  assert.equal(s.post({ brief: brief(), summary: 'Summary text' }).status, 'sent');
  assert.equal(s.post({ brief: brief({ exportedAt: 'later' }) }).status, 'already-sent');
  assert.equal(s.mail.length, 1);
  assert.equal(s.mail[0].to, 'adamjroder@gmail.com');
  assert.equal(s.mail[0].attachments[0].name, 'debrie-theatres-build-brief.json');
  assert.match(s.mail[0].body, /Summary text/);
  assert.equal(s.post({ brief: brief({ project: 'Other' }) }).status, 'sent');
  assert.equal(s.mail.length, 2);
});

test('daily cap, size limit and invalid payloads send nothing', () => {
  const s = loadScript();
  for (let i = 0; i < 25; i++) assert.equal(s.post({ brief: brief({ project: `P${i}` }) }).status, 'sent');
  assert.equal(s.post({ brief: brief({ project: 'P25' }) }).error, 'daily-limit');
  assert.equal(s.mail.length, 25);
  const t = loadScript();
  assert.equal(t.post({ brief: { sections: [] } }).error, 'invalid');
  assert.equal(t.ctx.doPost({ postData: { contents: 'not json' } }).error, 'server-error');
  assert.equal(t.post({ brief: brief({ notes: 'x'.repeat(1600000) }) }).error, 'too-large');
  assert.equal(t.mail.length, 0);
});
