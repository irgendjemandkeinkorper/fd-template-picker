# Start here: updating the INDY template sites

These are the instructions for the **Activation team**: the people who set up and edit cinema websites built from the nine picker templates. Read this page once, then use the guide for the template you're working on. Each template guide lists the exact pages, sections and IDs for that site.

> **Last checked against live INDY on 3 December 2026.** Page and section IDs were read directly from the admin. If something here doesn't match what you see, trust the admin and tell the template maintainer so the guide can be fixed.

## Quick fixes

- **A film or showtime is missing.** The page isn't the problem. Showtimes come from the programme (Booking Weeks), not from the page. See [Films and showtimes](#films-and-showtimes).
- **A price or menu item is wrong.** Change the item in **Concessions**, not on the page. See [Food and drink menus](#food-and-drink-menus).
- **I saved, but the live site hasn't changed.** Saving isn't publishing. Click the yellow publish icon on the page's row. See [Publish your change](#publish-your-change).
- **The colours look wrong after a change.** Check the six colour roles in **Theme & Style**. Don't add colour codes to a section. See [Change colours](#change-colours).
- **The page looks broken after I edited text.** You probably removed a wrapper or class name in a Custom block. Undo it from the page history. See [Edit text in a Custom block](#edit-text-in-a-custom-block).

## The nine template sites

All nine live in **Region US-BETA → Circuit INDY Demo**. Each site is a finished demo cinema with the same set of pages (Home, Films, Menu & Bar, Private Events, Events & Late Nights, Membership, Visit) styled in its own way.

| Picker card | Template | INDY site | Site ID | Live site |
| --- | --- | --- | ---: | --- |
| A | Showcase | Showcase | 193 | [template-showcase-demo-indy-consumer.netlify.app](https://template-showcase-demo-indy-consumer.netlify.app/) |
| B | Reel | Reel | 185 | [template-reel-indy-consumer.netlify.app](https://template-reel-indy-consumer.netlify.app/) |
| C | Neon | Neon | 186 | [template-neon-indy-consumer.netlify.app](https://template-neon-indy-consumer.netlify.app/) |
| D | Cameo | Cameo | 187 | [template-cameo-indy-consumer.netlify.app](https://template-cameo-indy-consumer.netlify.app/) |
| E | Metropolis | Metropolis | 188 | [template-metropolis-indy-consumer.netlify.app](https://template-metropolis-indy-consumer.netlify.app/) |
| F | Encore | Encore | 191 | [template-encore-indy-consumer.netlify.app](https://template-encore-indy-consumer.netlify.app/) |
| G | Splice | Splice | 189 | [template-splice-indy-consumer.netlify.app](https://template-splice-indy-consumer.netlify.app/) |
| H | Prologue | Prologue | 190 | [template-prologue-indy-consumer.netlify.app](https://template-prologue-indy-consumer.netlify.app/) |
| I | Pause | Pause | 192 | [template-pause-indy-consumer.netlify.app](https://template-pause-indy-consumer.netlify.app/) |

A tenth design, **Resonant** (card J), lives in a different circuit (US-BETA → MALLORY TEMPLATES → Resonant) and isn't covered by these guides yet.

## Before you change anything

1. **Check the three selectors at the top right of the admin:** Region, Circuit and Site. They must read *US-BETA*, *INDY Demo* and the template you mean to edit. Most mistakes start with the wrong site selected, because every template has pages with the same names.
2. **Take a "before" screenshot** of the live page on desktop and on a phone.
3. **Know which kind of change you're making.** Use the table below. It tells you where to go.

| You want to change… | Where it lives | Affects |
| --- | --- | --- |
| Colours, logo, fonts | Settings → Website And Marketing → **Theme & Style** | The whole site, as soon as you save |
| Menu links (header, footer, phone menu) | Settings → Website And Marketing → **Navigations** | The whole site, as soon as you save |
| Footer text and links | Settings → Website And Marketing → **Global Widgets** → Footer | The whole site |
| Words, images and links on a page | Settings → Website And Marketing → **Pages** → the page → its section | That page, after you publish it |
| Films, posters and showtimes | **Booking Weeks** (programme) and **Movies** | Every page that shows films |
| Food items, prices, photos | **Concessions** items and categories | Every page that shows the menu |

### Never click these

- **The `publish` icon in the top bar.** It pushes configuration to registers and other devices. It doesn't publish a web page.
- **Developer → Developer Site Settings → Trigger Site Deploy.** It rebuilds the whole site's hosting. You never need it for content changes.
- **Force Update** on anything linked to a library. It can overwrite the site's own edits.

## How a template site is put together

**Pages** are made of **sections**, stacked from top to bottom. There are two kinds of section:

- **Built-in widgets** (Showtimes, Explore Movies, Concessions Menu, Generic Form, Poster Carousel). These fill themselves from INDY data: films, showtimes, menu items. You change their *settings*, not their contents.
- **Custom blocks** (type "Custom"). These are hand-written HTML for things INDY has no widget for: membership tiers, private-hire packages, the visit card, the homepage teaser cards. You edit their text directly.

Each template's look comes from CSS saved in three places: **Theme & Style** (site-wide), each page's **Custom Styles**, and each section's **Advanced Styling → Custom CSS**. The Activation team normally doesn't need to touch CSS. The template guides tell you which settings the design depends on, so you don't switch them off by accident.

### Page IDs: "list" and "edit"

Every page has two IDs:

- The **list ID** is the number in the Pages list. It's the published page.
- The **edit ID** appears in the editor header as "Edit Page (n)". It's the draft you actually edit.

Sections work the same way. The template guides give you the **edit** ID for each section, because that's the one you'll see in the editor. Don't try to work one ID out from the other; they aren't a fixed distance apart.

### Old pages you can ignore

Each site still contains about 40 older pages ("Variant A Circuit", "Variant K Clubhouse", "QA Scratch" and so on). Only the pages listed in each template guide are live. Leave the others alone, and don't switch their hidden sections back on.

## Films and showtimes

The homepage **Now Showing** design and the **Films** page fill themselves from the programme. To change which films show, and when, you change the programme, not the page.

What's programmed on the demo sites now:

- **Two screens:** Screen 1, plus Screen 2 (120 seats), which was added in December so the designs could be tested with a full day of films.
- **10 films a day**, five sessions on each screen at 10:00am, 12:00pm, 3:00pm, 6:00pm and 9:00pm.
- **Scheduled through 31 December 2026.** The week starting 1 January isn't scheduled yet, so from 1 January the demo sites will show no films until someone programmes January.

To add or change films for a week:

1. Open **Booking Weeks** (type "Booking Weeks" in the admin search bar) and choose the week.
2. **1. Plan Elements:** check that the "Popular" plan has enough titles (it's set to 14). If a week was published before, raise the Title Count with **+** and click **UPDATE**.
3. **2. Title Selection** and **3. Plan Layout:** drag a film poster onto each slot.
4. **Save.**
5. **4. Schedule:** choose **All** days → **BUILD** → **PUBLISH** → **SAVE**. The Save button should then turn grey.
6. Check the live homepage. Today's new showtimes can take a few minutes to appear; other days appear straight away.

Film details (title, poster, synopsis, rating) come from the film's own record in **Movies**. Ticketing is switched off on these demo sites, so the time buttons don't sell tickets. That's intentional.

## Food and drink menus

The **Menu & Bar** page uses the built-in **Concessions Menu** widget. Items, prices, descriptions, photos and categories all come from **Concessions**. Edit the item there and every page that shows the menu updates.

- An item only appears if it's available on the **Website** sales channel and its category is shown on the website.
- Each template guide says which widget settings the design needs (for example, some designs hide photos on purpose). Don't flip those settings to "fix" the look.
- If a category or item is missing, check the item's sales channels and the category first. The page is rarely the problem.

## Edit text in a Custom block

1. In **Pages**, search for the page, check its row matches the guide, and click **EDIT**.
2. Find the section by **name** (the guide gives the name and edit ID) and click its **EDIT**.
3. Open the code view (**`</>`**). You'll see HTML.
4. Change **only the words and links between the tags.** Leave every `class="…"` and every wrapper element exactly as it is; the design depends on them.
5. Click the code window's **Save**, then **Save** on the section.
6. Close the editors and [publish the page](#publish-your-change).

Good habits:

- **Copy the whole HTML into a text file before you start,** so you can paste it back if something goes wrong.
- **Keep the number of cards, rows or tiers the same** unless the template guide says otherwise. Many designs colour or angle cards by their position, so a fourth card may not look right.
- Prices and benefits in membership and private-hire blocks are **display text only**. Editing them doesn't create membership products or change checkout.

## Change colours

Colours live in **Theme & Style**, as six roles: **Primary, Secondary, Accent, Dark, Background** and **Header**. Each template guide has a table showing what each role colours in that design.

1. Open **Theme & Style**, check the Site selector, and change the colour.
2. Before saving, check the two switches **Show Social Media Icons** and **Logo Centered**. We've seen the form load with both switched off even though the live site has them on (seen on Resonant on 2 December). If they look wrong, set them back before saving.
3. Click the close **X** first. If it shows an "Unsaved changes" list, check that only your change is in it. Then go back and **Save**.
4. Theme changes go live **as soon as you save**; there's no draft. Check the homepage and one other page on desktop and on a phone.

Don't fix colours by typing colour codes into a section's CSS. If text becomes hard to read after a colour change, try a different value for the role, or ask the template maintainer.

## Change fonts and the logo

- **Logo:** Theme & Style → logo images (there are light and dark versions, and a small logo mark). Upload replacements in the same proportions.
- **Fonts:** each template loads Google Fonts from one `@import` line at the top of Theme & Style → **Custom Styles (CSS)**. The template guide lists which fonts the design uses. Changing fonts is a design change, so ask the template maintainer, because the CSS refers to the font names directly.

## Menus and the footer

- **Header, phone menu and footer links:** Settings → Website And Marketing → **Navigations**. Each link has switches for where it appears (Header, Menu, Footer). Changes go live when you save.
- **Footer text:** **Global Widgets → Footer → Full Width block → Display Items → Custom Text.** Keep the `fdp-demo-footer` class on the outer element. The footer's styling is in Theme & Style, so the widget's own CSS box does nothing.

A known oddity: in Navigations, the **Films** link points at a page called "Movies" (/movies) that isn't published, but on the live sites the Films link correctly opens **/movie-lineup/**. Leave it as it is; it works.

## Publish your change

1. Save the section, then close the section and page editors.
2. In the **Pages** list, the page's row shows a **yellow publish icon** (it looks like a circle of arrows, `published_with_changes`). Click it.
3. The icon disappears when the page is published.
4. Open the live site and check the page on **desktop** and on a **phone** (or a narrow browser window about 390px wide). Wait for films, menu items and images to finish loading before judging.

Theme & Style, Navigations and Global Widgets don't need this step; they're live as soon as you save.

## Contact forms

Each Visit page has a built-in **Generic Form** with three required fields: Name, Email and "What you have in mind". Edit its heading, intro text and fields in the form section itself. Where submissions are emailed is a separate setting in the form. It hasn't been tested on the demo sites, so set it up and send a test before relying on it for a real cinema.

## Troubleshooting

| What you see | What to check first |
| --- | --- |
| Now Showing is empty | Is anything programmed for today? (Booking Weeks.) Is the right site selected? |
| A menu item or category is missing | The item's Website sales channel and its category, in Concessions |
| Saved but not live | Publish the page from its row in the Pages list |
| The whole site changed colour | Theme & Style was saved; check the six roles and the Unsaved-changes list |
| A Custom block lost its layout | A class or wrapper was removed. Paste back your copy or restore from page history |
| Header icons or logo position changed | The two Theme & Style switches (Show Social Media Icons, Logo Centered) |
| Text unreadable on a phone only | Check on a real phone or a 390px window. Report it with a screenshot; don't patch with CSS |

## Words used in these guides

| Word | Meaning |
| --- | --- |
| Section | One block on a page, such as the showtimes, a menu or a custom block |
| Widget | A built-in section that fills itself from INDY data |
| Custom block | A section of hand-written HTML |
| List ID / edit ID | The published page's ID / the draft you edit (see above) |
| Programme | The films and showtimes scheduled in Booking Weeks |
| Template maintainer | The person who owns a template's design and CSS |
