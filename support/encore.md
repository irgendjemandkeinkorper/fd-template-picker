# Encore: how to update this template

A bold graphic design: a fixed side rail with numbered navigation, price-led menus and ledger tables.

**Site:** US-BETA → INDY Demo → Encore (site 191) · **Picker card:** F · **Live site:** [template-encore-indy-consumer.netlify.app](https://template-encore-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Encore.

## Quick fixes

- **Why are there no film posters on the homepage?** The index-ledger design leaves them out on purpose. Posters still appear on the Films page.
- **Food photos don't show.** Photos are switched off for the receipt design. Leave the setting off.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Encore menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-encore-indy-consumer.netlify.app/) | 6632 / 6675 | Showtimes Hero, Showtimes, **27690**<br>Encore - Explore the Cinema, Custom, **27692** |
| Films | [/movie-lineup/](https://template-encore-indy-consumer.netlify.app/movie-lineup/) | 6604 / 6647 | Encore - Films Introduction, Custom, **27603**<br>Movies - Explore Lineup, Explore Movies, **27604**<br>Movies - All Showtimes, Showtimes, **27605** |
| Menu & Bar | [/food-drink/](https://template-encore-indy-consumer.netlify.app/food-drink/) | 6603 / 6646 | Food F - Price Table, Concessions Menu, **27602** |
| Membership | [/membership/](https://template-encore-indy-consumer.netlify.app/membership/) | 6607 / 6650 | Membership F - Tariff, Custom, **27613** |
| Private Events | [/private-hire/](https://template-encore-indy-consumer.netlify.app/private-hire/) | 6609 / 6652 | Events F - Hire Schedule, Custom, **27617** |
| Events & Late Nights | [/events-late-nights/](https://template-encore-indy-consumer.netlify.app/events-late-nights/) | 6608 / 6651 | Encore - Events Programme, Custom, **27615** |
| Visit | [/visit/](https://template-encore-indy-consumer.netlify.app/visit/) | 6600 / 6643 | Find Us F - Coordinates, Custom, **27595**<br>Contact F - Ledger, Generic Form, **27596** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Index ledger.** Films are numbered lines in a ledger with boxed time stamps. There are **no posters**, on purpose.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 27690): Grid display, Block view, **Dark Mode on**. Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Encore - Explore the Cinema** (Custom, section 27692) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 27603), **Explore Movies** (27604), which lists the films, and **All Showtimes** (27605). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**Till receipt.** The menu prints as one long till receipt: item, description and price.

The menu is the built-in **Concessions Menu** widget (section 27602). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** Grid view, **photos off**, descriptions on, category filters on the left. Keep these as they are.

## Membership

**Tariff table.** A sharp price table; on phones each plan stacks as its own block. Restyled with CSS only. Keep each plan as one complete row.

The tiers (three plans as rows of a tariff table) are hand-written in a **Custom** block (section 27613). To change a name, price or benefit:

1. Open page 6607 (edit 6650), then the section **Membership F - Tariff**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `cn-tariff`, `cn-table`, `cn-tariff__note`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Events F - Hire Schedule** (Custom, section 27617). A schedule table of hire options. Keep `cn-hire`, `cn-wrap`, `cn-head` and `cn-table`, and keep every option as a complete row.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Encore - Events Programme** (Custom, section 27615) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Find Us F - Coordinates** (Custom, section 27595) holds the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact F - Ledger** (Generic Form, section 27596) is the contact form. Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Encore design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#55565C` | Main buttons and selected showtimes (the ledgers mostly use Dark and Background) |
| Secondary | `#D0C9BA` | Alternate surfaces such as the Sign Up button |
| Accent | `#B9A576` | The header divider and footer rules |
| Dark | `#27282E` | Ledger text, table rules and dark graphic blocks |
| Background | `#F5F2E9` | The paper page and light text in the dark side rail |
| Header | `#202126` | The fixed side rail on desktop and the header band on phones |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Encore uses Archivo Black (headings) and IBM Plex Mono (numbers and times), loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep **Dark Mode** on in the homepage Showtimes widget.
- Keep **Show Images** off in the Food widget.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- Section padding uses `&{}` in the section CSS, and the spacer `span.q-pl-xl:first-child` is hidden so the heading and days line up on the left.
- The side rail is fixed, so full-page screenshots need the rail handled separately.
- Archivo Black is in the `@import` line; IBM Plex Mono was already loaded.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
