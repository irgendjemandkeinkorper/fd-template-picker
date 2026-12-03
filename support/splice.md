# Splice: how to update this template

Loud poster typography: huge condensed titles, acid-bright stickers and label-maker tape.

**Site:** US-BETA → INDY Demo → Splice (site 189) · **Picker card:** G · **Live site:** [template-splice-indy-consumer.netlify.app](https://template-splice-indy-consumer.netlify.app/)

> **Checked against live INDY on 3 December 2026.** New to the templates? Read [Start here](start-here.html) first. It explains publishing, colours, films and what never to click. This page only covers what's specific to Splice.

## Quick fixes

- **Long film titles take up a lot of space.** That's the design: titles are the main feature. They wrap onto more lines on phones. A day of 22 films is about 2,000px on desktop and 2,800px on a phone.
- **Food photos and descriptions don't show.** Both are switched off for the label-tape design. Leave them off.
- **A film or showtime is missing.** Films come from the programme, not the page. See [Films and showtimes](start-here.html#films-and-showtimes).
- **A menu price is wrong.** Change the item in Concessions; the Splice menu updates by itself. See [Food and drink menus](start-here.html#food-and-drink-menus).
- **I saved but the live site hasn't changed.** Publish the page from its row in the Pages list. See [Publish your change](start-here.html#publish-your-change).

## Pages at a glance

Search the **Pages** list for the list ID, then open the section by its name. The section ID shown is the one you'll see in the editor.

| Page (menu name) | Live address | Page ID (list / edit) | Section to edit: name, type, ID |
| --- | --- | --- | --- |
| Home | [/](https://template-splice-indy-consumer.netlify.app/) | 6461 / 6504 | Showtimes Hero, Showtimes, **28057**<br>Splice - Explore the Cinema, Custom, **27068** |
| Films | [/movie-lineup/](https://template-splice-indy-consumer.netlify.app/movie-lineup/) | 6432 / 6475 | Splice - Films Introduction, Custom, **26971**<br>Movies - Explore Lineup, Explore Movies, **26972**<br>Movies - All Showtimes, Showtimes, **26973** |
| Menu & Bar | [/food-drink/](https://template-splice-indy-consumer.netlify.app/food-drink/) | 6431 / 6474 | Food G - Colour Tile Wall, Concessions Menu, **26970** |
| Membership | [/membership/](https://template-splice-indy-consumer.netlify.app/membership/) | 6435 / 6478 | Membership G - Poster Pass, Custom, **26981** |
| Private Events | [/private-hire/](https://template-splice-indy-consumer.netlify.app/private-hire/) | 6437 / 6480 | Events G - Diagonal Stack, Custom, **26985** |
| Events & Late Nights | [/events-late-nights/](https://template-splice-indy-consumer.netlify.app/events-late-nights/) | 6436 / 6479 | Splice - Events Programme, Custom, **26983** |
| Visit | [/visit/](https://template-splice-indy-consumer.netlify.app/visit/) | 6428 / 6471 | Splice - Visit Information, Custom, **26963**<br>Contact G - Two Tone Split, Generic Form, **26964** |

Two more pages, **Lobby Riot** and **Projectionist's Programme**, are linked from the footer only. The page names in the Pages list differ from the menu names: "Food Drink", "Private Hire", "Events Late Nights", and the homepage is listed under an old variant name. Every other page in the list is an older draft. Leave those alone.

## Home: Now Showing

**Title stack.** Each film is a full-width row with a huge title (colours rotate ink, lilac, acid), a small clipped poster and acid "sticker" times.

This section is the built-in **Showtimes** widget, so it fills itself with the films and times programmed for the chosen day. You never type films into it. To change films or times, change the programme (see [Films and showtimes](start-here.html#films-and-showtimes)).

**Settings the design depends on** (Showtimes Hero, section 28057): Grid display, Block view, **Dark Mode on**. Don't change these, or the layout will fall back to INDY's default look.

Under the films, **Splice - Explore the Cinema** (Custom, section 27068) is a short set of cards that link to the Menu & Bar, Private Events, Membership and Visit pages. To change a card's wording, edit the text inside that block (see [Edit text in a Custom block](start-here.html#edit-text-in-a-custom-block)). Changing a card here doesn't change the page it links to.

## Films page

The Films page (/movie-lineup/) has three sections: a short **introduction** (Custom, 26971), **Explore Movies** (26972), which lists the films, and **All Showtimes** (26973). Edit the introduction's words in the Custom block. The other two fill themselves from the programme.

If a film appears in one list but not the other, compare the two widgets' filters and dates; they're set separately.

## Menu & Bar

**Label-maker tape.** Every item is a crooked strip of label tape with the price on the right. No photos.

The menu is the built-in **Concessions Menu** widget (section 26970). Items, prices, descriptions and photos all come from **Concessions**, so edit the item there.

**Settings the design depends on:** Grid view, **photos off**, **descriptions off**, category filters along the top. Keep these as they are.

## Membership

**Price bands.** One full-width band per plan with the price as the headline; the "most picked" band is acid-bright and skewed. The bands were designed for exactly three plans.

The tiers (three plans) are hand-written in a **Custom** block (section 26981). To change a name, price or benefit:

1. Open page 6435 (edit 6478), then the section **Membership G - Poster Pass**.
2. Open the code view (`</>`) and copy all the HTML somewhere safe first.
3. Change only the words between the tags. Change a tier's name, price, benefits and link together so they still match.
4. Save the code window, save the section, close the editors and publish the page.

**Keep these class names:** `fdp-content`, `fdp-grid`, `fdp-card`, `fdp-number`, `fdp-actions`, `fdp-action`.

The prices and benefits here are display text. Editing them doesn't create membership products or change what customers can buy.

## Private Events

**Events G - Diagonal Stack** (Custom, section 26985). A diagonal stack of occasion cards. Keep `cut-events` and each whole `cut-event` card. Reordering cards changes their tints.

Edit the words and links in the same way as membership. Enquiry links should keep pointing at the Visit page's contact form (`/visit/#contact`).

## Events & Late Nights

**Splice - Events Programme** (Custom, section 26983) holds the editorial cards (Classic favourites, Family screenings, Late nights) that link to the Films page. They're words and links only: they don't schedule anything, and they're separate from Private Events.

## Visit and contact

**Splice - Visit Information** (Custom, section 26963) holds the address, map link and visitor information. The address is a made-up demo address, so replace the address and the map link together for a real cinema.

**Contact G - Two Tone Split** (Generic Form, section 26964) is the contact form. Edit its heading, introduction and fields in the form section. It has three required, full-width fields: Name, Email and "What you have in mind". Where submissions are emailed is set in the form and hasn't been tested on this demo.

## Colours

Change these in **Theme & Style** (see [Change colours](start-here.html#change-colours)). This is what each role colours in the Splice design:

| Role | Current colour | What it colours in this design |
| --- | --- | --- |
| Primary | `#704CB0` | Main buttons and one of the rotating title colours |
| Secondary | `#D4B7EF` | The lilac alternate tint |
| Accent | `#D6A5CF` | Poster details and the header divider |
| Dark | `#302240` | Poster ink and the deep membership surface |
| Background | `#F7F1FB` | The light paper page and light text on deep panels |
| Header | `#28203D` | The navigation band |

Some buttons use a lighter tint of Primary with Dark text on purpose. After any colour change, check the homepage films, the menu and the membership page on a phone.

## Fonts

Splice uses Big Shoulders Display (huge titles) and Space Mono (labels and prices), loaded from the `@import` line at the top of Theme & Style → Custom Styles (CSS). The design's CSS refers to these names directly, so changing fonts is a job for the template maintainer.

## Leave these alone

- Keep **Show Images** and **Show Description** off in the Food widget.
- Keep exactly three membership plans.
- **Section names.** The design's CSS is attached to each section, so renaming or replacing a section can drop its styling.
- **Hidden sections** on these pages. They're older versions kept for reference; switching them on would add duplicate content.
- **Class names in Custom blocks.** Change the words, not the `class="…"` attributes or wrapper elements.

## For the template maintainer

The Activation team can skip this section.

- The Food page's shared page CSS overrides the section's own background, so the food design is built for the light page.
- v1 CSS is kept in the page history.
- Design CSS lives in three places: Theme & Style → Custom Styles (site-wide), each page's Custom Styles, and each section's gear → Advanced Styling → Custom CSS. Section CSS is automatically prefixed with that section's live class, which uses a different ID from the admin section ID.
- Custom-block section CSS is re-parsed when saved: comments are removed and any declaration using `var(...)` is dropped, so use literal colours there. Widget sections keep `var()`.
- Publish with the page row's `published_with_changes` icon. Never use the top-bar publish icon or Trigger Site Deploy.
