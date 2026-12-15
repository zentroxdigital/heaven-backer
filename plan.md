# Heaven Bakers — Site Content Plan

The site today is a pure storefront: browse → cart → checkout → track order. The goal
of this revamp is to make it feel like a real bakery's home on the web — content people
read and come back to — while keeping the shop intact underneath it.

Each page below lists its sections **top to bottom, in the order they'll appear**, so it's
clear exactly what goes where.

---

## 1. Home (`/`)

| # | Section | Status |
|---|---|---|
| 1 | Hero (bakery-photo background, floating product cards) | exists — redesigned |
| 2 | Feature links strip (Products / Custom Orders / Recipes & Tips) — overlaps the hero's bottom edge | exists — new |
| 3 | Product showcase (horizontal scroll carousel) | exists — redesigned |
| 4 | **Chairman's Message** — a quote/testimonial band with the chairman's photo and a short message, like a letter from ownership | exists — new |
| 5 | **This Week Offer** — one featured/discounted product, big photo, price, "Order Now" | exists — new |
| 6 | **Main Services We Provide** — icon grid (Cakes, Pastries, Custom Orders, Fast Delivery), each with a short line + "Read More" | exists — new |
| 7 | **CTA band** — a bold call-to-action strip (e.g. "Order your celebration cake today") | **new** |
| 8 | Testimonials strip — 3–4 customer quotes | planned |
| 9 | Gallery preview — 6–8 recent photos, "See more" → `/gallery` | planned |
| 10 | Find a Branch strip — nearest branches, "See all branches" → `/branches` | planned |
| 11 | Blog teaser — latest 2–3 posts, "Read more" → `/blog` | planned |
| — | `VideoReels` / `TrustBadges` components exist in code but are switched off | re-enable once real video/press content is ready |

Sections 4–6 and 8 above are modeled on a reference bakery theme the client liked (weekly
offer block, icon services grid, an owner/chairman testimonial band, and a bold CTA strip).

## 2. Menu / Shop (`/products`, `/product/[slug]`), Cart, Checkout, Track Order, Account, Login/Register

Unchanged — these already work. They just get better product photography/copy over time.

## 3. About (`/about`)

| # | Section |
|---|---|
| 1 | Hero banner — tagline + a real bakery photo (replace stock image) |
| 2 | Founder's note — how the bakery started, in their own words |
| 3 | Timeline / milestones — key years (founded, first branch, etc.) |
| 4 | Values grid — existing 4-icon block, rewritten with real specifics |
| 5 | Team photos — a few faces from the kitchen/front desk |
| 6 | CTA — "Visit one of our branches" → `/branches` |

## 4. Branches / Locations (`/branches`, `/branches/[slug]`) — **new**

They operate multiple branches, so this needs its own page rather than being folded into
Contact.

| # | Section |
|---|---|
| 1 | Intro line — "Find your nearest Heaven Bakers" |
| 2 | City/area filter (if branches span multiple areas) |
| 3 | Branch card grid — photo, name, address, phone, hours, "Get directions" map link, per branch |
| 4 | Optional branch detail page (`/branches/[slug]`) — larger photos, manager/contact, specialty items sold only at that branch, if any branch needs more than a card can hold |

**New model:** `Branch` (name, slug, address, area/city, phone, hours, photo, mapUrl, specialtyNote).
**Admin:** list/create/edit screen, same pattern as Categories.

## 5. Blog / Recipes & Tips (`/blog`, `/blog/[slug]`) — **new**

| # | Section |
|---|---|
| 1 | Post grid — cover image, title, excerpt, category tag (Recipe / Tips / Behind the Scenes) |
| 2 | Post detail — cover image, body, publish date, related posts |

**New model:** `BlogPost` (title, slug, coverImage, body, category, publishedAt).
**Admin:** list/create/edit.

## 6. Gallery (`/gallery`) — **new**

| # | Section |
|---|---|
| 1 | Filterable photo grid — by category (Events, Custom Cakes, Branch Interiors, Customer Moments) |
| 2 | Lightbox view on click |

**New model:** `GalleryImage` (image, caption, category).
**Admin:** simple uploader + category tag.

## 7. Testimonials / Reviews (`/reviews`) — **new**

| # | Section |
|---|---|
| 1 | Full list of customer quotes + rating + (optional) photo |
| — | Feeds the Home testimonials strip (section 1.5) too |

**New model:** `Testimonial` (name, quote, rating, photo, branch — optional).

## 8. FAQ (`/faq`) — **new**

| # | Section |
|---|---|
| 1 | Categorized accordion: Ordering, Delivery, Payment, Custom Cakes, Branches/Pickup |

Static content page — no new model needed to start.

## 9. Custom Orders / Cake Inquiry (`/custom-orders`) — **new**

| # | Section |
|---|---|
| 1 | Inspiration gallery (can reuse Gallery images tagged "Custom Cakes") |
| 2 | Inquiry form — occasion, size, flavor notes, budget range, date needed, contact info |
| 3 | Pricing/lead-time guidance text |

Inquiry stored as a lead (or emailed) — no catalog item needed.

## 10. Contact (`/contact`)

Stays as the general contact form; add a short line pointing to `/branches` for
location-specific info, and `/faq` for common questions.

---

## Navbar & information architecture

Single row: **Logo — Home · All Cakes · About — Contact Us (button, right)**. No search
bar, no account icon (admin signs in at a direct `/admin/login` URL, never from the
storefront nav), no cart icon in the bar — the cart now lives as a floating button in
the bottom-right corner, stacked above the WhatsApp button.

As pages ship, add them next to the existing links in roughly this order so the bar
grows from "shop" toward "shop + content" without crowding:

**Home · All Cakes · Branches · Blog · Gallery · About — Contact Us**

Once the links before the Contact Us button pass ~5–6 items, group About/Branches/Gallery/Team
under a single "Our Story" dropdown instead of adding more top-level items.

## Suggested build order

1. **Branches** — model + admin + page (real, time-sensitive business info; many locations need this now)
2. About page rewrite (content the client already has, no new model)
3. FAQ page (static, fast to ship)
4. Testimonials model + Home section
5. Gallery model + page
6. Blog model + admin + public pages (the biggest lift)
7. Custom Orders inquiry page
8. Re-enable VideoReels/TrustBadges once media is ready

Track day-to-day progress against this list in `running.md`.
