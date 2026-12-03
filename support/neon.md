# Neon: how to update this template

A late-night design: dark teal panels, lime highlights, ticket-shaped cards and a lit-up menu board.

**Site:** US-BETA → INDY Demo → Neon (site 186) · **Picker card:** C · **Live site:** [template-neon-indy-consumer.netlify.app](https://template-neon-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Neon.

## Quick fixes

- **The Films page heading is hard to read.** On the Films page, open Explore Movies (section 26024) and check **Movies → Heading Color** is **Default**. Default keeps it light on the dark page.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Neon menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-neon-indy-consumer.netlify.app/) | 6197 / 6240 | Showtimes Hero, Showtimes, **26080**<br>Neon - Explore the Cinema, Custom, **26081** |
| Films | [/movie-lineup/](https://template-neon-indy-consumer.netlify.app/movie-lineup/) | 6174 / 6217 | Neon - Films Introduction, Custom, **26023**<br>Movies - Explore Lineup, Explore Movies, **26024**<br>Movies - All Showtimes, Showtimes, **26025** |
| Menu & Bar | [/food-drink/](https://template-neon-indy-consumer.netlify.app/food-drink/) | 6173 / 6216 | Food C - Tile Wall, Concessions Menu, **26022** |
| Membership | [/membership/](https://template-neon-indy-consumer.netlify.app/membership/) | 6177 / 6220 | Membership C - Card Ledger, Custom, **26033** |
| Private Events | [/private-hire/](https://template-neon-indy-consumer.netlify.app/private-hire/) | 6179 / 6222 | Events C - Ticket Stack, Custom, **26037** |
| Events & Late Nights | [/events-late-nights/](https://template-neon-indy-consumer.netlify.app/events-late-nights/) | 6178 / 6221 | Neon - Events Programme, Custom, **26035** |
| Visit | [/visit/](https://template-neon-indy-consumer.netlify.app/visit/) | 6170 / 6213 | Find Us C - Night Map, Custom, **26015**<br>Contact C - Statement Line, Generic Form, **26016** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Lightbox rail.** Films glow on a dark rail like a lightbox. Extra films scroll sideways, so a busy day doesn't make the page longer.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 26080): Grid display, Block view, **Dark Mode on**. Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Neon - Explore the Cinema** (Custom, section 26081) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 26023), **Explore Movies** (26024), which lists the films, and **All Showtimes** (26025). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**Diner light board.** Items glow like a lit diner menu board.

The menu is the built-in **Concessions Menu** widget (section 26022). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** Grid view, photos on, descriptions on, category filters on the left. Keep these as they are.

## Membership

**Member cards.** Three glowing membership cards and a points-redemption list. This block was rewritten for the redesign, so older instructions that mention `mbc` classes are out of date.

The tiers (Parterre, Balcony and Circle cards, plus a five-line "redeem" list) are hand-written in a **Custom** block (section 26033). To change a name, price or benefit:

1. Open page 6177 (edit 6220), then the section **Membership C - Card Ledger**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `nmc`, `nmc__tiers`, `nmc__tier`, `nmc__card`, `nmc--par`, `nmc--bal`, `nmc--cir`, `nmc__name`, `nmc__price`, `nmc__ben`, `nmc__go`, `nmc__redeem`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Events C - Ticket Stack** (Custom, section 26037). "Take the whole house" and four tickets: One room, one night; Doors at eleven; A film and four courses; Bring the whole floor. Each ticket has a label, a detail line and an enquiry link.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Neon - Events Programme** (Custom, section 26035) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Find Us C - Night Map** (Custom, section 26015) holds the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact C - Statement Line** (Generic Form, section 26016) is the contact form (its heading reads "Talk to Neon"). Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Neon design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#087F82` | Teal buttons and selected items |
| Secondary | `#71DBCC` | Light supporting fills and numbered card details |
| Accent | `#CEEF68` | Lime outlines, perforation details and button decoration (not body text) |
| Dark | `#102E33` | The main dark panels, and text on light controls |
| Background | `#F0FAF7` | Light text on dark panels, and light form surfaces |
| Header | `#092D34` | The navigation band and darker feature panels |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Neon uses Tilt Neon (headings) plus the theme's body font, loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep **Dark Mode** on in the homepage Showtimes widget.
- Keep the Films page Explore Movies **Heading Color** on Default.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- Tilt Neon is loaded through the Theme & Style `@import` line.
- Theme CSS includes a scoped fix for the phone "Sign Up" button text; keep it.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
