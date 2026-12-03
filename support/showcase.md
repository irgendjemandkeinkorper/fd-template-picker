# Showcase: how to update this template

A classic picture-palace look: gold on near-black, compact cards and cinema-style navigation.

**Site:** US-BETA → INDY Demo → Showcase (site 193) · **Picker card:** A · **Live site:** [template-showcase-demo-indy-consumer.netlify.app](https://template-showcase-demo-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Showcase.

## Quick fixes

- **On phones, there's a white band behind the sticky "jump to category" button on Menu & Bar.** This is a known open issue in the design, not something you caused. Leave it for the template maintainer.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Showcase menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-showcase-demo-indy-consumer.netlify.app/) | 6797 / 6840 | Showtimes Hero, Showtimes, **28280**<br>Showcase - Explore the Cinema, Custom, **28281** |
| Films | [/movie-lineup/](https://template-showcase-demo-indy-consumer.netlify.app/movie-lineup/) | 6776 / 6819 | Showcase - Films Introduction, Custom, **28241**<br>Movies - Explore Lineup, Explore Movies, **28242**<br>Movies - All Showtimes, Showtimes, **28243** |
| Menu & Bar | [/food-drink/](https://template-showcase-demo-indy-consumer.netlify.app/food-drink/) | 6775 / 6818 | Food A - Chip Rail, Concessions Menu, **28240** |
| Membership | [/membership/](https://template-showcase-demo-indy-consumer.netlify.app/membership/) | 6779 / 6822 | Membership A - Tier Rail, Custom, **28251** |
| Private Events | [/private-hire/](https://template-showcase-demo-indy-consumer.netlify.app/private-hire/) | 6781 / 6824 | Events A - Rate Card, Custom, **28255** |
| Events & Late Nights | [/events-late-nights/](https://template-showcase-demo-indy-consumer.netlify.app/events-late-nights/) | 6780 / 6823 | Showcase - Events Programme, Custom, **28253** |
| Visit | [/visit/](https://template-showcase-demo-indy-consumer.netlify.app/visit/) | 6772 / 6815 | Find Us A - Map Strip, Custom, **28233**<br>Contact A - Compressed Column, Generic Form, **28234** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Marquee spotlight.** Films sit on a dark stage like a cinema marquee, with gold time buttons.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 28280): Grid display, Block view, **Dark Mode on**. Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Showcase - Explore the Cinema** (Custom, section 28281) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 28241), **Explore Movies** (28242), which lists the films, and **All Showtimes** (28243). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**Concession stand board.** Categories read like the menu board over a concession counter.

The menu is the built-in **Concessions Menu** widget (section 28240). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** Grid view, photos on, descriptions on, category filters on the left. Keep these as they are.

## Membership

**Velvet rope tiers.** Three tier cards in a row, restyled with CSS only; the HTML is the original tier rail.

The tiers (Parterre, Balcony and Circle) are hand-written in a **Custom** block (section 28251). To change a name, price or benefit:

1. Open page 6779 (edit 6822), then the section **Membership A - Tier Rail**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `mba`, `mba__grid`, `mba__card`, `mba--par`, `mba--bal`, `mba--cir`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Events A - Rate Card** (Custom, section 28255). Six occasions under the heading "Six ways to take the room". Each has a title, a short description, a price line and an enquiry link.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Showcase - Events Programme** (Custom, section 28253) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Find Us A - Map Strip** (Custom, section 28233) holds the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact A - Compressed Column** (Generic Form, section 28234) is the contact form (its heading reads "Ask Showcase anything"). Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Showcase design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#A37721` | Main buttons and the gold underline on homepage links |
| Secondary | `#E4C873` | Lighter membership details and numbered labels |
| Accent | `#D8AB4F` | Thin gold edges, such as the top rule on feature cards |
| Dark | `#1E2630` | Dark card surfaces and strong text |
| Background | `#F8F4E8` | Cream page and form surfaces, and cream text on dark panels |
| Header | `#191B25` | The navigation band and the homepage teaser background |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Showcase uses Anton (big headings) plus the theme's body font, loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep **Dark Mode** on in the homepage Showtimes widget; the marquee design is built on the dark stage.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- Page 6855 ("Variant A Circuit" duplicate) has someone else's unpublished changes. Leave it alone.
- Anton is loaded through the Theme & Style `@import` line.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
