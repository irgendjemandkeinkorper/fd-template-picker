/**
 * Template picker -> email sender (Google Apps Script web app).
 * Deploy: Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
 *
 * Limits:
 * - One email per config: the fingerprint of the choices (project, notes, colours, fonts, sections)
 *   is stored after sending; the same config again gets "already-sent" and no email.
 * - DAILY_CAP emails per day in total, so a flood of different configs can't fill the inbox.
 * - Requests over MAX_CHARS are refused.
 */
var TO = 'adamjroder@gmail.com';
var DAILY_CAP = 25;
var MAX_CHARS = 1500000;
var TZ = 'America/Indianapolis';

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    if (!raw || raw.length > MAX_CHARS) return reply_({ ok: false, error: 'too-large' });
    var payload = JSON.parse(raw);
    var brief = payload && payload.brief;
    if (!brief || typeof brief !== 'object' || !Array.isArray(brief.sections) || !brief.buildContract) return reply_({ ok: false, error: 'invalid' });
    var key = configFingerprint(brief);
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var props = PropertiesService.getScriptProperties();
      if (props.getProperty('sent:' + key)) return reply_({ ok: true, status: 'already-sent', key: key });
      var day = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
      var count = Number(props.getProperty('day:' + day) || 0);
      if (count >= DAILY_CAP) return reply_({ ok: false, error: 'daily-limit' });
      sendEmail_(brief, String(payload.summary || ''), key);
      props.setProperty('sent:' + key, new Date().toISOString());
      props.setProperty('day:' + day, String(count + 1));
      return reply_({ ok: true, status: 'sent', key: key });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'server-error' });
  }
}

function doGet() {
  return reply_({ ok: true, service: 'fd-template-picker-email' });
}

function sendEmail_(brief, summary, key) {
  var project = String(brief.project || '').trim().slice(0, 80) || 'Untitled cinema';
  var slug = project.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cinema';
  var json = JSON.stringify(brief, null, 2) + '\n';
  MailApp.sendEmail({
    to: TO,
    subject: 'Template picker build brief: ' + project,
    body: 'A new website configuration was sent from the template picker.\n\n' +
      'Project: ' + project + '\nConfig ID: ' + key.slice(0, 12) + '\n\n' +
      (summary ? summary.slice(0, 20000) + '\n\n' : '') +
      'The full build brief JSON is attached.',
    attachments: [Utilities.newBlob(json, 'application/json', slug + '-build-brief.json')],
  });
}

// Keep in step with configIdentity() / canonicalJson() in email.mjs (tests/email.test.mjs checks both agree).
function configIdentity(brief) {
  return {
    project: String(brief.project == null ? '' : brief.project).trim().toLowerCase(),
    notes: String(brief.notes == null ? '' : brief.notes).trim(),
    palette: brief.palette == null ? null : brief.palette,
    typography: brief.typography == null ? null : brief.typography,
    sections: (brief.sections || []).map(function (s) {
      return { slot: s.slot, optionId: s.optionId, included: !!s.included, note: String(s.note == null ? '' : s.note).trim() };
    }),
  };
}

function canonicalJson(value) {
  if (Array.isArray(value)) return '[' + value.map(canonicalJson).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().filter(function (k) { return value[k] !== undefined; })
      .map(function (k) { return JSON.stringify(k) + ':' + canonicalJson(value[k]); }).join(',') + '}';
  }
  return JSON.stringify(value == null ? null : value);
}

function configFingerprint(brief) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, canonicalJson(configIdentity(brief)), Utilities.Charset.UTF_8);
  return bytes.map(function (b) { return ((b + 256) % 256).toString(16); }).map(function (h) { return h.length < 2 ? '0' + h : h; }).join('');
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
