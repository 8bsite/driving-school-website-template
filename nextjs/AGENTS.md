# AGENTS.md: driving school website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use (`lib/motion/scenes.js`): `.included__main` `.included__unit` (unpack), `.areas__cell` (coverage), `.method__row` `.method__jargon` `.method__plain` `.method__term` (plain), `.prices__card` `.prices__cell` (hours), `.footer__cell` (footer cells).
- The interactive parts in `components/ui/`: `NavBar` needs `.nav__menu`, `.nav__sheet`, `.nav__close` and the `is-tucked` class on the header; `PassedReel` needs `.passed__reel`, `.passed__track` and the classes `is-looping` and `is-offscreen`; `ContactForm` needs `.contact__status` with `data-sent` and `data-missing`.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Nervous?` is 8, `Good.` is 5, `Let’s go.` is 9, `merge.` is 6. The three big words in the nervous panels and the footer wordmark each carry one; CSS sizes the type from it, so update N when you change the words.
- Price cards: the `<data className="prices__hours" value="10">` value is the hour count. The squares are drawn by `cells(n)` in `components/sections/Prices.tsx`: change the number there as well as in the visible text.
- The district board is a grid of 24 cells in three zones: the coverage scene reads each cell's position and its zone class (north, east, south), and one cell per zone carries the centre class. Keep that pattern when you change areas.
- The tunnel's cell positions are inline custom properties on each cell (`--fleet-near`, `--fleet-len` and left, top, width, height in percent): move or add cells by editing those values.
- Colours and fonts are variables in the tokens file in `styles/`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email): real value in, attribute out; no value, remove it (no image: drop `og:image` from `app/layout.tsx`, set `twitter:card` to `summary`).
- Book a lesson buttons (nav bar, phone menu, side rail) and "Book a first lesson" under the headline: now `#contact`; the owner's online booking page, or keep `#contact` once the form is connected.
- "See prices" under the headline: now `#prices`; keep, or a page with full price details.
- "Choose your car" in the cars section: now `#contact`; a booking page with a car or gearbox choice, or keep `#contact`.
- "Choose First ten", "Choose Test ready", "Choose the intensive" on the package cards: now `#contact`; a checkout or booking link for each package, or keep `#contact`.
- Phone links (nav bar, phone menu, contact card): now `tel:` with a placeholder number; the owner's real number.
- The booking form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `postcode`, `gearbox`, `message`) sends nothing: it shows a thank-you line when name and phone are filled. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms or similar) in `submit()` before that, or delete the form.
- The name merge (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (17, Unsplash: included 1, fleet 4, instructors 4, passed 8): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md. The passed photos are the `PHOTOS` list in `components/sections/Passed.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Prices: £42 an hour pay as you go; First ten £395, saves £25; Test ready £760, saves £80; Two-week intensive £1,150 (prices).
- What the price covers: dual-control car, fuel, insurance, pick-up and drop-off, theory app; no booking fee or test-day surcharge (included, prices).
- Lesson stages and typical hours: 4-6, 8-12, 6-10, 2-4 and 2 hours (opening).
- Fleet: six hatchbacks, manual and automatic, two electric, with dual pedals and parking sensors (fleet).
- Instructors: Ravi Mistry (former examiner, Gujarati), Jess Okafor (nine years, never raised her voice), Tom Brennan (fifteen years on a city bus), Ola Nowak (intensive courses, Polish), their next-free slots, and "all approved by the DVSA" (instructors, footer). The portraits are stock photos of real people and their alt texts name them.
- Pass figures: eighty-one passed this year, fifty-eight first time; three learner quotes with names and months, one mentioning a roundabout at Cheetham Hill (passed).
- Area: twenty-four named Manchester districts and three test centres (Cheetham Hill, Openshaw, West Didsbury), the colour zone of each (areas).
- Hours: lessons 7am to 9pm every day, free changes up to 24 hours before, one, two or three-hour lessons (included); office Monday to Saturday 9:00-18:00 (contact).
- Intensive terms: ten weekdays, three hours a day, practical test booked at the end of the fortnight (prices).
- Pick-up: any address inside the zone; theory app free for learners with every official practice question (included).
- Promise: a call back within one working day (contact, form thank-you line).
- Company: "merge. Driving School Ltd", the Manchester address, the phone and email, which are placeholders (footer, contact, nav).

## Known limits
- Without JavaScript the phone menu button cannot open the sheet, and the hour squares and the form line do not work. The photo reel shows its eight photos twice (the second set is hidden from screen readers) and does not loop.
- The booking form sends nothing; connect a form service first.
- On phones the four-section navigation is only in the menu sheet; the top bar shows the wordmark, the Book a lesson button and the menu button. On wide screens the side rail slides out of view while you scroll down and returns on a move up.
- The nervous panels hold a sticky stage inside a 330svh track; on short landscape screens the panels' text has little room.
- With reduced motion the photo reel does not move but stays clipped, so only the photos that fit the width show and the rest cannot be scrolled to.
- Without scroll-driven animation support (Firefox today) and with reduced motion on, the page shows its finished tiles: no load-in on the opening, the bento and tunnel at rest, every district coloured, the nervous panels as three stacked cards, the jargon struck through, the hour squares filled. Firefox still loops the photo reel.
- The district board is laid out for 24 cells and the packages for three cards in a row (`data-8b-fixed`); other counts leave gaps in the grid.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and merge left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #eef0f3, `primary` or `on-surface` #0e0e10, `card-white` #ffffff, `secondary` #ffb300, `accent-orange` #ff5b37, `accent-red` #ec3b41, `accent-green` #22c35d, `accent-blue` #3d84f7, `tertiary` #a15cf6, `accent-lilac` #cdb4fa, `neutral` #575a62. Fonts: `font-pliant`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Fleet.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
