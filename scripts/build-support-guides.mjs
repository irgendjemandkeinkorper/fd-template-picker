// Builds the published support guides in support/:
//   support/start-here.md (hand-written)          -> support/start-here.html
//   support/guides-data.mjs (facts per template)  -> support/<template>.md + .html
// Run: node scripts/build-support-guides.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEMPLATES, CHECKED } from '../support/guides-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'support');
const live = (t, p = '') => `https://${t.host}.netlify.app/${p}`;
const classes = (list) => list.map((c) => `\`${c}\``).join(', ');

export function templateMarkdown(t) {
  const L = [];
  const h = t.home, f = t.films, food = t.food, m = t.membership, hire = t.hire, ev = t.events, v = t.visit;
  L.push(`# ${t.name}: how to update this template`, '',
    `${t.look}`, '',
    `**Site:** US-BETA → INDY Demo → ${t.name} (site ${t.siteId}) · **Picker card:** ${t.letter} · **Live site:** [${t.host}.netlify.app](${live(t)})`, '',
    `> **Checked against live INDY on ${CHECKED}.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to ${t.name}.`, '');

  L.push('## Quick fixes', '');
  for (const [q, a] of t.quick) L.push(`- **${q}** ${a}`);
  L.push(`- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).`,
    `- **A menu price is wrong.** Change the item in Concessions; the ${t.name} menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).`,
    `- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).`, '');

  L.push('## Pages at a glance', '',
    'Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you\'ll see in the editor.', '',
    '| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |', '| --- | --- | --- | --- |',
    `| Home | [/](${live(t)}) | ${h.list} / ${h.edit} | Showtimes Hero, Showtimes, **${h.showtimes}**<br>${h.teaserName}, Custom, **${h.teaser}** |`,
    `| Films | [/movie-lineup/](${live(t, 'movie-lineup/')}) | ${f.list} / ${f.edit} | ${f.introName}, Custom, **${f.intro}**<br>Movies - Explore Lineup, Explore Movies, **${f.explore}**<br>Movies - All Showtimes, Showtimes, **${f.showtimes}** |`,
    `| Menu & Bar | [/food-drink/](${live(t, 'food-drink/')}) | ${food.list} / ${food.edit} | ${food.name}, Concessions Menu, **${food.id}** |`,
    `| Membership | [/membership/](${live(t, 'membership/')}) | ${m.list} / ${m.edit} | ${m.name}, Custom, **${m.id}** |`,
    `| Private Events | [/private-hire/](${live(t, 'private-hire/')}) | ${hire.list} / ${hire.edit} | ${hire.name}, Custom, **${hire.id}** |`,
    `| Events & Late Nights | [/events-late-nights/](${live(t, 'events-late-nights/')}) | ${ev.list} / ${ev.edit} | ${ev.name}, Custom, **${ev.id}** |`,
    `| Visit | [/visit/](${live(t, 'visit/')}) | ${v.list} / ${v.edit} | ${v.info.map(([id, n]) => `${n}, Custom, **${id}**`).join('<br>')}<br>${v.form[1]}, Generic Form, **${v.form[0]}** |`, '',
    'Two more pages, **Lobby Riot** and **Projectionist\'s Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.', '');

  L.push('## Home: Now Showing', '', h.design, '',
    'This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).', '',
    `**Settings the design depends on** (Showtimes Hero, section ${h.showtimes}): ${h.settings}. Don't change these, or the layout will fall back to INDY's default look.`, '',
    `Under the films, **${h.teaserName}** (Custom, section ${h.teaser}) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.`, '');

  L.push('## Films page', '',
    `The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, ${f.intro}), **Explore Movies** (${f.explore}), which lists the films, and **All Showtimes** (${f.showtimes}). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.`, '',
    'If a film appears in one list but not the other, compare the two widgets\' filters and dates; they\'re set separately.', '');

  L.push('## Menu & Bar', '', food.design, '',
    `The menu is the built-in **Concessions Menu** widget (section ${food.id}). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.`, '',
    `**Settings the design depends on:** ${food.settings}. Keep these as they are.`, '');

  L.push('## Membership', '', m.design, '',
    `The tiers (${m.tiers}) are hand-written in a **Custom** block (section ${m.id}). To change a name, price or benefit:`, '',
    `1. Open page ${m.list} (edit ${m.edit}), then the section **${m.name}**.`,
    '2. Open the code view (`</>`) and copy all the HTML somewhere safe first.',
    '3. Change only the words between the tags. Change a tier\'s name, price, benefits and link together so they still match.',
    '4. Save the code window, save the section, close the editors and publish the page.', '',
    `**Keep these class names:** ${classes(m.classes)}.`, '',
    'The prices and benefits here are display text. Editing them doesn\'t create membership products or change what customers can buy.', '');

  L.push('## Private Events', '', `**${hire.name}** (Custom, section ${hire.id}). ${hire.what}`, '',
    'Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page\'s contact form (`/visit/#contact`).', '');

  L.push('## Events & Late Nights', '',
    `**${ev.name}** (Custom, section ${ev.id}) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.`, '');

  L.push('## Visit and contact', '',
    `${v.info.map(([id, n]) => `**${n}** (Custom, section ${id})`).join(' and ')} ${v.info.length > 1 ? 'hold' : 'holds'} the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.`, '',
    `**${v.form[1]}** (Generic Form, section ${v.form[0]}) is the contact form${v.formTitle ? ` (its heading reads "${v.formTitle}")` : ''}. Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.`, '');

  L.push('## Colours', '',
    'Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the ' + t.name + ' design:', '',
    '| Role | Current colour | What it colours in this design |', '| --- | --- | --- |',
    ...Object.entries(t.palette).map(([role, hex]) => `| ${role} | \`${hex}\` | ${t.roleNotes[role]} |`), '',
    'Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.', '');

  L.push('## Fonts', '', `${t.name} uses ${t.fonts}, loaded from the \`@import\` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.`, '');

  L.push('## Leave these alone', '', ...t.leave.map((x) => `- ${x}`),
    '- **Section names.** The design\'s CSS is attached to each section, so renaming or replacing a section can drop its styling.',
    '- **Hidden sections** on these pages. They\'re older versions kept for reference; switching them on would add duplicate content.',
    '- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.', '');

  L.push('## For the template maintainer', '',
    'The Activation team can skip this section.', '',
    ...t.maintainer.map((x) => `- ${x}`),
    `- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.`,
    '- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.',
    '- Publish with the page row\'s `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.', '');
  return L.join('\n');
}

// ---------- minimal Markdown -> HTML (headings, paragraphs, lists, tables, notes, inline) ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9 -]/g, '').trim().replace(/\s+/g, '-');
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s).replace(/&lt;br&gt;/g, '<br>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' rel="noopener"' : ''}>${t}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
}
export function toHtml(md) {
  const lines = md.split('\n'), out = [], toc = [];
  let title = '';
  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const hm = line.match(/^(#{1,3}) (.*)$/);
    if (hm) {
      const level = hm[1].length, text = hm[2], id = slug(text);
      if (level === 1) title = text; else toc.push([level, id, text]);
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`); i++; continue;
    }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]), align = cells(rows[1]).map((c) => (c.endsWith(':') ? ' class="numeric"' : ''));
      out.push(`<div class="table-scroll" tabindex="0"><table><thead><tr>${head.map((c, k) => `<th${align[k]}>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(2).map((r) => `<tr>${cells(r).map((c, k) => `<td${align[k]}>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line), items = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) items.push(lines[i++].replace(/^(- |\d+\. )/, ''));
      out.push(`<${ordered ? 'ol' : 'ul'}>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    if (line.startsWith('> ')) {
      const parts = [];
      while (i < lines.length && lines[i].startsWith('>')) parts.push(lines[i++].replace(/^> ?/, ''));
      out.push(`<div class="notice"><p>${inline(parts.join(' '))}</p></div>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. |> )/.test(lines[i])) para.push(lines[i++]);
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return { title, body: out.join('\n'), toc };
}

const NAV = [['start-here', 'Start here', null], ...TEMPLATES.map((t) => [t.id, t.name, t.id])];
function page(id, md) {
  const { title, body, toc } = toHtml(md);
  const nav = NAV.map(([key, name, dot]) => `<a href="${key}.html"${key === id ? ' aria-current="page"' : ''}>${dot ? `<span class="design-dot design-dot--${dot}"></span>` : '<span class="design-dot" style="background:#142b3d"></span>'}${name}</a>`).join('');
  const tocHtml = toc.map(([lv, a, t]) => `<li class="toc-level-${lv}"><a href="#${a}">${inline(t)}</a></li>`).join('');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>${esc(title.replace(/[*`]/g, ''))} · Cinema Support</title><link rel="stylesheet" href="current-portal.css"></head><body><a class="skip-link" href="#main">Skip to guide</a><header class="topbar"><a class="brand" href="../#documentation"><span class="brand-mark" aria-hidden="true">CS</span><span>Cinema Support<small>INDY template guides for the Activation team</small></span></a><span class="internal-label">Template guide</span><button class="print-button" type="button" data-print>Print guide</button></header><div class="portal-grid"><aside class="sidebar"><nav aria-label="Template guides"><p class="nav-label">Guides</p>${nav}</nav></aside><main id="main" tabindex="-1"><div class="guide-tools"><a href="../#documentation">← Documentation</a><a href="${id}.md">Markdown version</a></div><article class="guide-article">${body}</article><footer class="page-footer">Checked against live INDY (US-BETA / INDY Demo) on ${CHECKED}. If anything here doesn't match the admin, trust the admin and tell the template maintainer.</footer></main><aside class="contents"><details class="toc-box" open><summary>On this page</summary><nav aria-label="Page contents"><ol>${tocHtml}</ol></nav></details></aside></div><script src="current-portal.js" defer></script></body></html>
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  fs.writeFileSync(path.join(dir, 'start-here.html'), page('start-here', fs.readFileSync(path.join(dir, 'start-here.md'), 'utf8')));
  for (const t of TEMPLATES) {
    const md = templateMarkdown(t);
    fs.writeFileSync(path.join(dir, `${t.id}.md`), md);
    fs.writeFileSync(path.join(dir, `${t.id}.html`), page(t.id, md));
  }
  console.log(`Built start-here + ${TEMPLATES.length} template guides.`);
}
