// Sends a finished build brief to the Activation team (adamjroder@gmail.com) through the Google Apps Script web app in apps-script/Code.gs.
// The script keeps the real one-email-per-config limit; the browser copy below only avoids pointless repeat requests.
export const SEND_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxC9lu_BQtuAtYGhcSuEni8VSugSXkUa6PwVJ-i7cwFH-D2gJfxk8arSVCyDytN3RVv/exec';
const SENT_KEY = 'fd-picker-sent-configs';

// Same rules as configFingerprint() in apps-script/Code.gs: only the choices count, not timestamps.
export function configIdentity(brief) {
  return {
    project: String(brief.project ?? '').trim().toLowerCase(),
    notes: String(brief.notes ?? '').trim(),
    palette: brief.palette ?? null,
    typography: brief.typography ?? null,
    sections: (brief.sections ?? []).map((s) => ({ slot: s.slot, optionId: s.optionId, included: !!s.included, note: String(s.note ?? '').trim() })),
  };
}
export function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  if (value && typeof value === 'object') return `{${Object.keys(value).sort().filter((k) => value[k] !== undefined).map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
  return JSON.stringify(value ?? null);
}
export async function configFingerprint(brief) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonicalJson(configIdentity(brief))));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function sentKeys() { try { return JSON.parse(localStorage.getItem(SENT_KEY) || '[]'); } catch { return []; } }
export function wasSent(key) { return sentKeys().includes(key); }
export function markSent(key) { try { localStorage.setItem(SENT_KEY, JSON.stringify([...new Set([...sentKeys(), key])].slice(-200))); } catch { /* private mode */ } }

// Returns { status: 'sent' | 'already-sent' } or throws an Error whose message is a server error code.
export async function sendBrief(brief, summary, endpoint = SEND_ENDPOINT) {
  if (!endpoint) throw new Error('not-configured');
  // text/plain keeps this a "simple" request, so Apps Script needs no CORS preflight.
  const response = await fetch(endpoint, { method: 'POST', body: JSON.stringify({ brief, summary }), redirect: 'follow' });
  const result = await response.json();
  if (!result.ok) throw new Error(result.error || 'server-error');
  return result;
}
