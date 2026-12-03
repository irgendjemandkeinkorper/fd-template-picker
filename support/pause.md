# Pause: how to update this template

Quiet and minimal, Japanese-inspired: white space, fine rules and a single red circle.

**Site:** US-BETA → INDY Demo → Pause (site 192) · **Picker card:** I · **Live site:** [template-pause-indy-consumer.netlify.app](https://template-pause-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Pause.

## Quick fixes

- **Which film becomes the big feature?** Whichever film the Showtimes widget lists first for the chosen day. There's no setting to pick it.
- **A food category has no round photo, or the wrong one.** The circle uses the photo of the **first item** in that category. Add or change that item's photo in Concessions.
- **The contact introduction is clipped.** The Visit page has its own small CSS fix for the form rows. If it's happening again, that page's Custom Styles were changed; ask the template maintainer.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Pause menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-pause-indy-consumer.netlify.app/) | 6721 / 6764 | Showtimes Hero, Showtimes, **28061**<br>Pause - Explore the Cinema, Custom, **28026** |
| Films | [/movie-lineup/](https://template-pause-indy-consumer.netlify.app/movie-lineup/) | 6690 / 6733 | Pause - Films Introduction, Custom, **27919**<br>Movies - Explore Lineup, Explore Movies, **27920**<br>Movies - All Showtimes, Showtimes, **27921** |
| Menu & Bar | [/food-drink/](https://template-pause-indy-consumer.netlify.app/food-drink/) | 6689 / 6732 | Food I - Few Items Wide Margins, Concessions Menu, **27918** |
| Membership | [/membership/](https://template-pause-indy-consumer.netlify.app/membership/) | 6693 / 6736 | Membership I - Quiet Return, Custom, **27929** |
| Private Events | [/private-hire/](https://template-pause-indy-consumer.netlify.app/private-hire/) | 6695 / 6738 | Events I - One Occasion at a Time, Custom, **27933** |
| Events & Late Nights | [/events-late-nights/](https://template-pause-indy-consumer.netlify.app/events-late-nights/) | 6694 / 6737 | Pause - Events Programme, Custom, **27931** |
| Visit | [/visit/](https://template-pause-indy-consumer.netlify.app/visit/) | 6686 / 6729 | Pause - Visit Information, Custom, **27911**<br>Contact I - One Question at a Time, Generic Form, **27912** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Red sun.** The first film of the day is the feature: a huge title and a poster with an offset shadow over a red circle. Every other film is a quiet ruled cell with its name and times, and a red dot marks the next time you can book.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 28061): Grid display, Block view, Dark Mode off. Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Pause - Explore the Cinema** (Custom, section 28026) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 27919), **Explore Movies** (27920), which lists the films, and **All Showtimes** (27921). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**One circle per course.** Each category shows one big round photo (taken from the **first item** in that category) with a red dot, a "Course n" label, a huge category name and a ruled list of names and prices.

The menu is the built-in **Concessions Menu** widget (section 27918). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** Grid view, photos on, descriptions on, category filters on the left. Keep these as they are.

## Membership

**One word.** "Plus" is set huge beside a red dot; Standard and Premier sit underneath as a two-column footnote. The design makes the **second** plan the big one, so keep Plus second.

The tiers (Standard, Plus and Premier) are hand-written in a **Custom** block (section 27929). To change a name, price or benefit:

1. Open page 6693 (edit 6736), then the section **Membership I - Quiet Return**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `fdp-content`, `fdp-quiet`, `fdp-kicker`, `fdp-quiet-row`, `fdp-number`, `fdp-actions`, `fdp-action`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Events I - One Occasion at a Time** (Custom, section 27933). One occasion per row with lots of space between them. Keep `ma-events`, each whole `ma-occasion` article and its `ma-occasion__number`.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Pause - Events Programme** (Custom, section 27931) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Pause - Visit Information** (Custom, section 27911) holds the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact I - One Question at a Time** (Generic Form, section 27912) is the contact form. Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Pause design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#526D7A` | Small accents and selected actions; the membership link stays transparent |
| Secondary | `#CCD8DB` | Supporting fills, such as the phone Sign Up button |
| Accent | `#A7B9B3` | Header and footer detail rules |
| Dark | `#2E4149` | Main text, numbers, fine dividers and form underlines |
| Background | `#F2F6F6` | The wide pale page, and light text in the dark header |
| Header | `#253740` | The navigation band |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Pause uses Shippori Mincho (headings) and Hanken Grotesk (text), loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep Plus as the second membership plan.
- Keep the membership link as a plain underlined link; don't turn it into a filled button.
- Keep the Visit page's own Custom Styles.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- The feature circle is 370px (230px on phones), offset right -70px and top -24px, so it doesn't cover the first row of the grid.
- The feature rating badge sits under the title (`flex-direction:column` on the feature title row).
- Custom-block CSS keeps `::first-line` and `::after` content; that's how "Plus" is set huge.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
