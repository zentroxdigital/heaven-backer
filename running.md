# Running — Heaven Bakers Site Revamp

Live tracker for the content revamp described in `plan.md`. Mirrors the same
pages/sections. Status key:

- ✅ Done
- 🟡 In progress
- ⬜ Coming up / not started

---

## Navbar
- ✅ Content mega-nav layout (search bar + category row) — superseded by simplified layout below
- ✅ Cake-category sub-links (Pastries/Desserts/Savory) removed from the bar
- ✅ Search field removed; nav links moved into that space
- ✅ Account icon removed (admin signs in via direct `/admin/login` URL, not the storefront nav)
- ✅ Cart icon removed from navbar; moved to a floating button (bottom-right, above WhatsApp button)
- ✅ "Contact Us" CTA button added on the right
- ✅ Store button added beside logo
- ✅ Logo wordmark ("Heaven Bakers" text) removed — logo image only
- ✅ Nav links added for Branches, Blog, Gallery, FAQ (pages not built yet — links are placeholders until pages ship)

## Home (`/`)
- ✅ Hero redesigned (bakery-photo background, floating product cards, signature badge)
- ✅ Feature links strip (Products / Custom Orders / Recipes & Tips) added, overlapping hero
- ✅ Category grid removed (redundant)
- ✅ Product showcase redesigned as a horizontal scroll carousel
- ✅ "Our Story" band removed from homepage
- ✅ This Week Offer section added (real products, admin-selected via `isWeeklyOffer`)
- ✅ Main Services We Provide (icon grid) added
- ✅ Chairman's Message (owner testimonial band) added, right after Product Showcase
- ⬜ CTA band
- ⬜ Testimonials strip
- ⬜ Gallery preview
- ⬜ Find a Branch strip
- ⬜ Blog teaser
- ⬜ Re-enable VideoReels / TrustBadges

## Branches / Locations (`/branches`) — new
- ⬜ `Branch` model
- ⬜ Admin CRUD
- ⬜ Branch card grid page
- ⬜ Branch detail page (`/branches/[slug]`)

## About (`/about`)
- ⬜ Hero banner (real photo)
- ⬜ Founder's note
- ⬜ Timeline / milestones
- ⬜ Values grid rewrite
- ⬜ Team photos
- ⬜ CTA to Branches

## Blog / Recipes & Tips (`/blog`) — new
- ⬜ `BlogPost` model
- ⬜ Admin CRUD
- ⬜ Post grid page
- ⬜ Post detail page

## Gallery (`/gallery`) — new
- ⬜ `GalleryImage` model
- ⬜ Admin uploader
- ⬜ Filterable grid + lightbox

## Testimonials / Reviews (`/reviews`) — new
- ⬜ `Testimonial` model
- ⬜ Admin CRUD
- ⬜ Reviews page
- ⬜ Home strip wired up

## FAQ (`/faq`) — new
- ⬜ Categorized accordion page

## Custom Orders / Cake Inquiry (`/custom-orders`) — new
- ⬜ Inspiration gallery section
- ⬜ Inquiry form
- ⬜ Pricing/lead-time copy

## Contact (`/contact`)
- ⬜ Add links to Branches and FAQ

---

## Done so far
- ✅ Navbar redesigned (Content Mega-Nav layout, then simplified to logo + links + Contact Us CTA)
- ✅ Navbar category sub-links removed
- ✅ Search field, account icon, and cart icon removed from navbar
- ✅ Cart moved to a floating button (bottom-right, above WhatsApp)
- ✅ Site content plan drafted (`plan.md`)
