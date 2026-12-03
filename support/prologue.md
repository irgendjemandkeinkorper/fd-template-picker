# Prologue: how to update this template

Ornate and literary: deep green, gilt frames, roman numerals and invitation-style cards.

**Site:** US-BETA → INDY Demo → Prologue (site 190) · **Picker card:** H · **Live site:** [template-prologue-indy-consumer.netlify.app](https://template-prologue-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Prologue.

## Quick fixes

- **The contact form's first field covers the introduction.** The Visit page has its own small CSS fix for this (`margin:16px 0 0` on the form rows). If it's happening again, that page's Custom Styles were changed; ask the template maintainer.
- **Food photos and descriptions don't show.** Both are switched off for the label design. Leave them off.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Prologue menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-prologue-indy-consumer.netlify.app/) | 6548 / 6591 | Showtimes Hero, Showtimes, **28059**<br>Prologue - Explore the Cinema, Custom, **27389** |
| Films | [/movie-lineup/](https://template-prologue-indy-consumer.netlify.app/movie-lineup/) | 6518 / 6561 | Prologue - Films Introduction, Custom, **27287**<br>Movies - Explore Lineup, Explore Movies, **27288**<br>Movies - All Showtimes, Showtimes, **27289** |
| Menu & Bar | [/food-drink/](https://template-prologue-indy-consumer.netlify.app/food-drink/) | 6517 / 6560 | Food H - Framed Bill of Fare, Concessions Menu, **27286** |
| Membership | [/membership/](https://template-prologue-indy-consumer.netlify.app/membership/) | 6521 / 6564 | Membership H - Subscribers Invitation, Custom, **27297** |
| Private Events | [/private-hire/](https://template-prologue-indy-consumer.netlify.app/private-hire/) | 6523 / 6566 | Events H - Invitations, Custom, **27301** |
| Events & Late Nights | [/events-late-nights/](https://template-prologue-indy-consumer.netlify.app/events-late-nights/) | 6522 / 6565 | Prologue - Events Programme, Custom, **27299** |
| Visit | [/visit/](https://template-prologue-indy-consumer.netlify.app/visit/) | 6514 / 6557 | Prologue - Visit Information, Custom, **27279**<br>Contact H - The Letter, Generic Form, **27280** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Gilt plates.** A dark green panel with an ornamented Cinzel heading; each poster sits in a double gold frame numbered "Plate I, II, III…", with italic titles and gold-ruled times.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 28059): Grid display, Block view, Dark Mode off. Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Prologue - Explore the Cinema** (Custom, section 27389) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 27287), **Explore Movies** (27288), which lists the films, and **All Showtimes** (27289). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**Apothecary labels.** Each item is an octagonal cream label with a gold border, numbered "No. 1, 2, 3…", with the price in oxblood.

The menu is the built-in **Concessions Menu** widget (section 27286). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** Grid view, **photos off**, **descriptions off**, category filters along the top. Keep these as they are.

## Membership

**Bookplates.** A dark invitation panel with three cream "Ex Libris" bookplates; the middle one (Plus) is larger.

The tiers (three plans, with Plus in the middle) are hand-written in a **Custom** block (section 27297). To change a name, price or benefit:

1. Open page 6521 (edit 6564), then the section **Membership H - Subscribers Invitation**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `fdp-content`, `fdp-invitation`, `fdp-kicker`, `fdp-grid`, `fdp-actions`, `fdp-action`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Events H - Invitations** (Custom, section 27301). Invitation cards with a double border. Keep `sb-events`, `sb-events__grid` and each whole `sb-invite` card. The double border comes from CSS, so don't imitate it with extra boxes or blank lines.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Prologue - Events Programme** (Custom, section 27299) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Prologue - Visit Information** (Custom, section 27279) holds the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact H - The Letter** (Generic Form, section 27280) is the contact form. Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Prologue design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#35674C` | Main buttons and the soft blush invitation tint |
| Secondary | `#BCCFAD` | The soft mint invitation tint and supporting fills |
| Accent | `#C0A066` | Gold details, the butter tint and dividers |
| Dark | `#263D30` | Text, the double frames and invitation rules |
| Background | `#F6F4E9` | The paper under invitations, menu and the letter form |
| Header | `#1E342A` | The navigation band |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Prologue uses Cinzel (headings and ornaments) and Cormorant Garamond (text), loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep **Show Images** and **Show Description** off in the Food widget.
- Keep the Visit page's own Custom Styles.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- Cinzel was added to the `@import` line; Cormorant Garamond was already there.
- A day of 22 films is about 1,850px on desktop and 2,470px on a phone.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
