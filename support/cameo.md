# Cameo: how to update this template

A hand-made scrapbook: paper collage, postcards, tape, and slightly tilted cards.

**Site:** US-BETA → INDY Demo → Cameo (site 187) · **Picker card:** D · **Live site:** [template-cameo-indy-consumer.netlify.app](https://template-cameo-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Cameo.

## Quick fixes

- **The loyalty card only shows three stamps.** That's deliberate: three earned stamps and seven empty slots. Don't type extra characters to "fill" it.
- **Food items without a photo look odd.** The pinboard design expects a photo on every item. Add one to the item in Concessions.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Cameo menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-cameo-indy-consumer.netlify.app/) | 6286 / 6329 | Showtimes Hero, Showtimes, **26406**<br>Cameo - Explore the Cinema, Custom, **26407** |
| Films | [/movie-lineup/](https://template-cameo-indy-consumer.netlify.app/movie-lineup/) | 6260 / 6303 | Cameo - Films Introduction, Custom, **26339**<br>Movies - Explore Lineup, Explore Movies, **26340**<br>Movies - All Showtimes, Showtimes, **26341** |
| Menu & Bar | [/food-drink/](https://template-cameo-indy-consumer.netlify.app/food-drink/) | 6259 / 6302 | Food D - Sticker Sheet, Concessions Menu, **26338** |
| Membership | [/membership/](https://template-cameo-indy-consumer.netlify.app/membership/) | 6263 / 6306 | Membership D - Loyalty Card, Custom, **26349** |
| Private Events | [/private-hire/](https://template-cameo-indy-consumer.netlify.app/private-hire/) | 6265 / 6308 | Events D - Noticeboard, Custom, **26353** |
| Events & Late Nights | [/events-late-nights/](https://template-cameo-indy-consumer.netlify.app/events-late-nights/) | 6264 / 6307 | Cameo - Events Programme, Custom, **26351** |
| Visit | [/visit/](https://template-cameo-indy-consumer.netlify.app/visit/) | 6256 / 6299 | Find Us D - Hand-drawn Map, Custom, **26331**<br>Contact D - Postcard, Generic Form, **26332** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Admit-one ticket stubs.** Each film is a paper ticket stub with its times printed on it, two across. On phones the stubs slim down and the times move under the title.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 26406): Grid display, Block view, **Dark Mode on** (gives the plum backdrop and light headings). Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Cameo - Explore the Cinema** (Custom, section 26407) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 26339), **Explore Movies** (26340), which lists the films, and **All Showtimes** (26341). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**Polaroid pinboard.** Each item is a polaroid photo pinned to a board, so item photos matter.

The menu is the built-in **Concessions Menu** widget (section 26338). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** Grid view, photos on, descriptions on, category filters on the left. Keep these as they are.

## Membership

**Luggage-tag tiers.** The three tiers hang like luggage tags under a loyalty card. Restyled with CSS only. The tag colours follow their order (first, second, third), so reordering tiers changes their colours.

The tiers (Regular; Regular, but more; and Practically staff, plus a ten-stamp loyalty card) are hand-written in a **Custom** block (section 26349). To change a name, price or benefit:

1. Open page 6263 (edit 6306), then the section **Membership D - Loyalty Card**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `od-club`, `od-club__card`, `od-club__stamps`, `od-club__tiers`, `od-club__tier`, `od-tilt`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Events D - Noticeboard** (Custom, section 26353). "Things we will happily let you do in here": six pinned notes (birthdays, private screenings, late-night hire, company events, school screenings, an open enquiry), each with a headline, a line of detail and an enquiry link.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Cameo - Events Programme** (Custom, section 26351) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Find Us D - Hand-drawn Map** (Custom, section 26331) holds the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact D - Postcard** (Generic Form, section 26332) is the contact form (its heading reads "Dear Cameo,"). Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Cameo design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#B84F3A` | Coral button edges, underlines and action tints |
| Secondary | `#F2B7A0` | Soft peach highlights and paper-card fills |
| Accent | `#DA8F48` | Rules, numbers and small paper details |
| Dark | `#3D2531` | Main text, the earned loyalty stamps, and the third tier's faint tint |
| Background | `#FFF4EB` | The cream page and paper, and light text on dark panels |
| Header | `#432A36` | Navigation lettering (the band itself stays paper-coloured) |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Cameo uses Caveat (handwriting) and Playfair Display (headings), loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep **Dark Mode** on in the homepage Showtimes widget; without it the headings and dates turn dark on the plum backdrop.
- Keep the three membership tiers in their current order.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- Caveat and Playfair Display are in the Theme & Style `@import` line.
- The ticket stubs were tested with 22 films: about 1,350px on desktop and 3,100px on a phone.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
