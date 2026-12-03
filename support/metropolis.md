# Metropolis: how to update this template

Clean and orderly, like a modern multiplex app: timetables, product grids and a plan comparison table.

**Site:** US-BETA → INDY Demo → Metropolis (site 188) · **Picker card:** E · **Live site:** [template-metropolis-indy-consumer.netlify.app](https://template-metropolis-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Metropolis.

## Quick fixes

- **A plan's tick or price is wrong.** Edit the cell in the membership comparison table (section 26665). Each benefit is one table row, and a tick is a cell with the `mx--ok` class.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Metropolis menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-metropolis-indy-consumer.netlify.app/) | 6373 / 6416 | Showtimes Hero, Showtimes, **26732**<br>Metropolis - Explore the Cinema, Custom, **26733** |
| Films | [/movie-lineup/](https://template-metropolis-indy-consumer.netlify.app/movie-lineup/) | 6346 / 6389 | Metropolis - Films Introduction, Custom, **26655**<br>Movies - Explore Lineup, Explore Movies, **26656**<br>Movies - All Showtimes, Showtimes, **26657** |
| Menu & Bar | [/food-drink/](https://template-metropolis-indy-consumer.netlify.app/food-drink/) | 6345 / 6388 | Food E - Catalogue, Concessions Menu, **26654** |
| Membership | [/membership/](https://template-metropolis-indy-consumer.netlify.app/membership/) | 6349 / 6392 | Membership E - Tiers, Custom, **26665** |
| Private Events | [/private-hire/](https://template-metropolis-indy-consumer.netlify.app/private-hire/) | 6351 / 6394 | Events E - Packages, Custom, **26669** |
| Events & Late Nights | [/events-late-nights/](https://template-metropolis-indy-consumer.netlify.app/events-late-nights/) | 6350 / 6393 | Metropolis - Events Programme, Custom, **26667** |
| Visit | [/visit/](https://template-metropolis-indy-consumer.netlify.app/visit/) | 6342 / 6385 | Find Us E - Location Card, Custom, **26647**<br>Contact E - Channels, Custom, **26649**<br>Contact E - Support Panel, Generic Form, **26648** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Time matrix.** Each film is a timetable row with white time chips, and the days are a segmented switch at the top.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 26732): Grid display, Block view, **Dark Mode on**. Shown on desktop and phone web only (not in the app).. Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Metropolis - Explore the Cinema** (Custom, section 26733) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 26655), **Explore Movies** (26656), which lists the films, and **All Showtimes** (26657). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**Order-to-seat cards.** White product cards with a photo and an "Add" pill, like ordering in an app.

The menu is the built-in **Concessions Menu** widget (section 26654). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** Grid view, photos on, descriptions on, category filters on the left. Keep these as they are.

## Membership

**Comparison table.** One table with the three plans as columns, ticks for each benefit, and the best-value column highlighted. This block was rewritten for the redesign, so older instructions about separate cards (`gr-mem`) are out of date. Edit the plan name, price and ticks inside the table.

The tiers (three plans in one comparison table) are hand-written in a **Custom** block (section 26665). To change a name, price or benefit:

1. Open page 6349 (edit 6392), then the section **Membership E - Tiers**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `mx`, `mx__head`, `mx__scroll`, `mx__table`, `mx__name`, `mx__price`, `mx__join`, `mx--best`, `mx__badge`, `mx--ok`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Events E - Packages** (Custom, section 26669). Three package cards (one marked "best") and a short FAQ. Keep `gr-pack`, `gr-pack__grid`, `gr-pack__card`, `gr-pack__card--best` and `gr-faq`. The featured look comes from the `--best` class, so copying an ordinary card won't make another featured one.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Metropolis - Events Programme** (Custom, section 26667) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Find Us E - Location Card** (Custom, section 26647) and **Contact E - Channels** (Custom, section 26649) hold the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact E - Support Panel** (Generic Form, section 26648) is the contact form. Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Metropolis design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#235D98` | Main buttons and the active showtime |
| Secondary | `#B0CDE9` | Supporting outlines and highlights, including the featured package |
| Accent | `#D9AC54` | The header divider and small status details |
| Dark | `#152F4A` | Supporting-page backgrounds and deep card surfaces |
| Background | `#F1F5FA` | Light text on dark pages and the light homepage surfaces |
| Header | `#102E4C` | The navigation band |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Metropolis uses Manrope plus the theme's body font, loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep **Dark Mode** on in the homepage Showtimes widget.
- Keep the `mx--best` class on the highlighted plan's cells only.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- The old membership HTML is backed up in the page history and in the admin browser's localStorage key `backup_metropolis_membership_26665`.
- Manrope is in the Theme & Style `@import` line.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
