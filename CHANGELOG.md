# Changelog — The Dandelion Website

A record of what changed on the website and why, newest first.

> **Scope.** This file is tracked in the repository, which is **public**. It covers changes to
> the website itself. Commercial reasoning — rate strategy, traffic figures, business-plan
> detail — is deliberately left out and kept in `CHANGELOG-INTERNAL.md`, which is local only
> and gitignored. If you are adding an entry here and find yourself writing a number that is
> not already visible on the public site, it belongs in the internal log instead.

---

## 31 December 2026 — Guide route tables checked, and places now link to their map listings

**Every distance and driving time in the guides was re-checked against Google Maps** on
31 December 2026. All of them held up; the published figures are slightly conservative, which
is the safer way round, so nothing needed changing.

**Place names in the route tables are now links.** Tap a charger, a jeep stand or a station and
its own Google Maps listing opens, with directions, opening hours and reviews.

**The three charger links in the EV guide used to drop a pin at a map coordinate.** A pin shows
a location but not the business, so there was no way through to its listing. They now open the
listing itself. Links were also added for the Dandeli charger, the Dudhsagar jeep stand, Londa
Junction, the Old Magazine House at Ganeshgudi and Phansoli.

Guides can now carry a Google Maps link on any route-table row, set in Studio.

---

## 31 December 2026 — Travel guides lead with booking

At the end of every travel guide, the main button is now **Check Availability & Book**, which
opens the booking engine, in place of the WhatsApp enquiry that was there before. Seeing the
cottages and huts is the second button, and WhatsApp stays as a link underneath for people with
questions first. This matches the Accommodation page, where booking is already the main action.

As everywhere else on the site, the booking engine opens in its own tab, so the guide stays
open behind it and a reader can come back.

---

## 31 December 2026 — Safari drive time corrected

Around Us now gives the drive to the Dandeli jungle safari as about 1 hr 35 min, from Google
Maps, matching the birdwatching guide. It used to say 1 hr 20 min.

---

## 31 December 2026 — Travel guides section

**New `/guides` section** for travel articles, such as how to drive from Bangalore to Goa.
Articles are written and edited in Sanity at `/studio` under "Travel Guide", with headings,
photos, links and a route table. A published article appears on the site within 15 minutes.

**Photo credits and photo grids.** Photos by other people show the photographer, the source and
the licence, as their free licences require. Several photos can be shown together in a grid.

**Unpublished articles stay hidden.** Until the first one is published, the section, its footer
link and its sitemap entries do not appear at all.

**First eight guides:** where to stay near Hubli and Dharwad on the way to Goa, Bangalore to Goa
by road, EV charging, Dudhsagar Falls, Kali River rafting, birdwatching, team offsites, and
Dandeli in the monsoon.

---

## 31 December 2026 — New attractions appear on Around Us

**Any attraction published in Studio now shows on the Around Us page.** Before, only the
original seven could appear; new ones were silently left out. A new attraction goes under
"Close to the Resort", or under "Heritage Day Trips" if its distance starts with "Several
hours". The Distance field in Studio explains this. The existing seven are unchanged.

---

## 30 December 2026 — Studio edits reach the site by themselves, drafts never do

**Published edits now appear within about 15 minutes.** Changes made in Studio to the menu,
activities, attractions, jobs or contact details used to wait until the website was next
redeployed. Every page now refreshes itself, as the accommodation page already did. The first
visitor after the 15 minutes may still see the old version while the new one is prepared.

**Unpublished drafts stay private.** An edit saved in Studio but not published could have
appeared on the site at the next update. The website now reads published content only.

---

## 30 December 2026 — SEO: canonical addresses and drive-time correction

**Every page now declares its official address** (a canonical tag). The same page can be
reached through different links, such as ones with ad-tracking added; search engines are now
told to treat them all as one page. Set once in `app/layout.tsx`, so new pages get it too.

**Drive times corrected.** The hidden description for search engines said the resort was one
hour from Belgaum, Hubballi and Dharwad, which disagreed with the Corporate page. Both now use
times checked on Google Maps: about 60 km and 1.5 hours from Belagavi and Dharwad, and about
2 hours from Hubballi.

---

## 30 December 2026 — Live rates, booking links, and ads tracking

**Room rates on `/accommodation` are now live from the booking engine.**
Rates used to be typed into Sanity by hand, while the booking engine is synced to the channel
manager — so prices moved with demand everywhere except the website, and guests met a
different figure at checkout. Price now has a single source: the website reads the booking
engine directly and refreshes every 15 minutes, so no one has to remember to update it.

The stored rate field was deliberately removed from the page's query rather than kept as a
backup. A backup would have quietly brought the stale price back the moment the booking engine
was unreachable, which is the exact problem being fixed. If the rate cannot be fetched the page
shows "Rates on enquiry" and a prompt to check live availability — never a price that might be
wrong. This was verified by deliberately breaking the connection and confirming the page still
renders correctly with no price shown.

Rates display as "from ₹X", because the real figure depends on the dates chosen.

**Booking links added.** The booking engine was live but unreachable from the website — every
button still went to WhatsApp. There are now five ways through: the header, the mobile menu,
the accommodation hero, and each of the Cottage and Hut sections. WhatsApp remains on each room
as the secondary option for questions.

All booking links **open in a new tab**. The booking engine is a separate site with no link
back here, so keeping it in its own tab is what lets guests return. "Groups & Events" was
shortened to "Groups" in the header so the navigation still fits on one line next to the new
button; the footer keeps the full label.

**Steam bath announcement removed.** The pop-up had been saying "opening very soon" since
1 October. The announcement component is kept, unused, ready to reuse when there is something
to announce.

**Google Ads tag added** so advertising clicks can be connected to bookings. Kept as its own
commit so it can be reverted independently.

---

## 1 October 2026 — Dandelion Kitchen page

**New `/kitchen` page** for Dandelion Kitchen, which became a separately listed business on
Google in late September. Its listing pointed at the resort homepage, so someone arriving from
a food search landed on a page about rooms.

The page is built for a driver on the Bangalore–Goa highway deciding whether to make a 500 m
detour — not for someone researching a holiday. It is mobile-first and deliberately light,
because most of that traffic is on a phone and signal in the area is weak. The first screen on
a phone answers the whole decision without scrolling: what food, when, how far, and whether you
can just turn up.

**Opening hours need care, and the code says so.** The kitchen is open continuously
08:00–21:30; the three serving windows are when the full kitchen runs, with tea, coffee and
snacks between. Only the continuous window goes into the structured data, matching the Google
listing. Listing just the serving windows would make the kitchen look closed at 4 pm.

**The menu lives in Sanity**, not in the code — it carries around 60 prices, and the project
rule is never to hard-code rates. Editable at `/studio` without a developer.

**Imagery is real photographs of the setting plus hand-drawn line art.** No stock food
photography: it reads as stock and sets an expectation the plate then has to meet. The page's
job is proving "garden setting, not roadside stop", which the real photographs do. Both chosen
photographs are free of identifiable faces.

Dandelion Kitchen uses its own map pin, distinct from the resort's, because it is a separate
listing. Same property — deliberate, not an error.

**Also in this release:** the stale "Reopening September 2026" pop-up was replaced (the
property had reopened a month earlier, and it was a full-screen modal, not a banner), and the
Corporate page's drive times were corrected — they had understated proximity to the Belgaum
belt while wrongly including Bangalore, which is far further away.

---

## 24 September 2026 — Contact page

Added a "Get Directions" button under the map.

---

## 20 June 2026 — Search and sharing

Google Analytics, Search Console verification, `sitemap.xml`, `robots.txt`, and structured data
describing the resort. Open Graph and Twitter card metadata with a purpose-cropped preview
image, so shared links render properly. Page titles standardised onto one template, and the
apostrophe in "Colonels'" switched to a typographic one so it stops being mangled in social
previews.

---

## 16–19 June 2026 — Groups and Corporate

Added the Groups & Events and Corporate Offsites pages, with navigation and footer updates.
Removed unused boilerplate graphics left over from the project template.

---

## 6–7 June 2026 — Content management

Connected Sanity CMS and added the editor at `/studio`, so text, rates, activities,
attractions and job listings can be changed without a developer. Added the Privacy Policy and
Terms pages, a favicon, and per-room facilities.

---

## 4–5 June 2026 — First build

Initial site: Next.js, Tailwind, and the page set — Home, Accommodation, Activities &
Facilities, Around Us, Galleries, Contact Us and Jobs. Several rounds of layout work on the
accommodation galleries, header and footer alignment, and section rhythm. All pages verified
at mobile and desktop widths.
