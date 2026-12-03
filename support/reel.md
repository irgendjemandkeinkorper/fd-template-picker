# Reel: how to update this template

An editorial, newspaper-like design: printed menus, broadsheet listings and a subscriber "bill".

**Site:** US-BETA → INDY Demo → Reel (site 185) · **Picker card:** B · **Live site:** [template-reel-indy-consumer.netlify.app](https://template-reel-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Reel.

## Quick fixes

- **Each film shows its full description, so the homepage gets long on phones.** That's how the broadsheet design works with 10 films a day (about 3,000px on a phone). Don't turn descriptions off in the widget; ask the template maintainer if it needs trimming.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Reel menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-reel-indy-consumer.netlify.app/) | 6110 / 6153 | Showtimes Hero, Showtimes, **25756**<br>Reel - Explore the Cinema, Custom, **25754** |
| Films | [/movie-lineup/](https://template-reel-indy-consumer.netlify.app/movie-lineup/) | 6088 / 6131 | Reel - Films Introduction, Custom, **25707**<br>Movies - Explore Lineup, Explore Movies, **25708**<br>Movies - All Showtimes, Showtimes, **25709** |
| Menu & Bar | [/food-drink/](https://template-reel-indy-consumer.netlify.app/food-drink/) | 6087 / 6130 | Food B - Printed Menu, Concessions Menu, **25706** |
| Membership | [/membership/](https://template-reel-indy-consumer.netlify.app/membership/) | 6091 / 6134 | Membership B - Subscriber Bill, Custom, **25717** |
| Private Events | [/private-hire/](https://template-reel-indy-consumer.netlify.app/private-hire/) | 6093 / 6136 | Private Parties B - Your Own Evening, Custom, **25721** |
| Events & Late Nights | [/events-late-nights/](https://template-reel-indy-consumer.netlify.app/events-late-nights/) | 6092 / 6135 | Reel - Events Programme, Custom, **25719** |
| Visit | [/visit/](https://template-reel-indy-consumer.netlify.app/visit/) | 6084 / 6127 | Find Us B - Street Plate, Custom, **25699**<br>Contact B - Split Desk, Generic Form, **25700** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Broadsheet listings.** Each film is a newspaper-style listing with its description and times, in columns like a printed page.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 25756): **List** display, Block view, Dark Mode off. Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Reel - Explore the Cinema** (Custom, section 25754) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 25707), **Explore Movies** (25708), which lists the films, and **All Showtimes** (25709). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**Printed menu.** A restaurant-style printed menu in a list layout: name, description and price on each line.

The menu is the built-in **Concessions Menu** widget (section 25706). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** **List** view, photos on, descriptions on, category filters on the left. Keep these as they are.

## Membership

**Ledger.** The tiers read like a subscriber's bill. Restyled with CSS only.

The tiers (Parterre, Balcony and Circle, plus a rewards (points) list) are hand-written in a **Custom** block (section 25717). To change a name, price or benefit:

1. Open page 6091 (edit 6134), then the section **Membership B - Subscriber Bill**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `mbb`, `mbb__tier`, `mbb__tcol`, `mbb__bcol`, `mbb__list`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Private Parties B - Your Own Evening** (Custom, section 25721). "Make it your occasion." with Celebrations, Private screenings and Company nights. Keep the `fdp-b-private-parties` wrapper.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Reel - Events Programme** (Custom, section 25719) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Find Us B - Street Plate** (Custom, section 25699) holds the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact B - Split Desk** (Generic Form, section 25700) is the contact form (its heading reads "Talk to Reel"). Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Reel design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#8E344A` | Main buttons, links and listing accents |
| Secondary | `#DFB2BA` | Soft supporting fills |
| Accent | `#BD8055` | Rules and small decorative details |
| Dark | `#30232A` | Body text and printed-menu ink |
| Background | `#FAF4EF` | The paper-coloured page |
| Header | `#34202C` | The navigation band |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Reel uses The theme's serif and body fonts, loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep the homepage Showtimes widget on **List** display; the broadsheet layout is built for it.
- Keep the Food widget on **List** view.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- The homepage Showtimes CSS includes a "Keep text readable" rule from an earlier fix. Keep it.
- In the live page the listings are `.main-display>div>.movie-container`; the editor preview shows a slider instead, so judge the design on the live site.
- Private Hire styling lives in that page's own Custom Styles, separate from the other pages.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
