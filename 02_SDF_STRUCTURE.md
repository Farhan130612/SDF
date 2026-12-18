# 02 - SDF Trust Website: Structure Blueprint

This file explains WHAT is being built, HOW it is organised and WHERE each piece of content from `01_SDF_CONTENT.md` goes. It contains structure only. Visual style lives in `03_ANTIGRAVITY_PROMPT.md`.

---

## 1. What we are building

A redesigned, stable, fast, fully responsive website for the Sustainable Development Foundation (SDF), a Delhi based not-for-profit working on health, agriculture, education, livelihood, gender, environment, community based organisations, and water and sanitation.

The old site at sdftrust.org has the right content but is cluttered and unstable. The new site keeps ALL existing content and programmes, presents it in a clean and trustworthy structure, and works equally well on desktop and phone.

Primary visitors, in priority order:
1. CSR teams and corporate foundations evaluating SDF as an implementation partner
2. Government officers and institutional funders
3. Individual donors and philanthropists
4. Prospective volunteers and job seekers
5. Communities and journalists

Primary goals of the site:
1. Build trust in the first 10 seconds (who SDF is, what it does, where, since when)
2. Let a CSR reader find a programme and its proof in two clicks
3. Make it easy to contact SDF or support its work

## 2. Technical shape

- Static, fast, SEO friendly site. Recommended: Next.js (App Router) with static export and Tailwind CSS, or Astro. The agent may choose, but it must be static or statically generated.
- Content lives in data files (`/content/*.json` or `.md`), generated from `01_SDF_CONTENT.md`, so the client can edit text without touching layout.
- One reusable template for all 8 programme pages, one reusable card component for projects.
- Hosting target: Vercel or Netlify, connected to the client's custom domain `sdftrust.org` with HTTPS, and `www` redirecting to the apex (or the reverse, one canonical).
- Site favicon: required (SDF logo mark exported as SVG, 32x32 PNG, 180x180 apple-touch-icon, and `site.webmanifest`).
- No localStorage dependency for core features. No third party trackers by default.
- Forms: contact form posts to a form service (Formspree, Netlify Forms or Resend) and also shows the plain email address as fallback.

## 3. Sitemap

```
/                                  Home
/about                             Who We Are (story, mission, vision, registration)
/about/approach                    Our Approach
/about/team                        Our Team
/about/partners                    Our Partners and Supporters
/about/gallery                     Our Gallery (photos and videos)
/news                              Latest News (old site: /news)
/resources                         Resources and Publications (reports, brochures, PDFs)
/programs                          All Programmes overview
/programs/health
/programs/agriculture
/programs/education
/programs/livelihood
/programs/gender
/programs/environment
/programs/cbo
/programs/water-and-sanitation
/partner-with-us                   CSR and institutional partnership page
/get-involved                      Donate, volunteer, careers (and calls for proposals if client wants)
/contact                           Contact and map
/privacy                           Privacy policy
/terms                             Terms of use
/404                               Friendly not-found page
```

Redirects (keep old links alive):
- `/about-who-we-are` to `/about`
- `/news` stays `/news`
- `/program/10` to `/programs/health`
- `/program/11` to `/programs/agriculture`
- `/program/12` to `/programs/education`
- `/program/13` to `/programs/livelihood`
- `/program/15` to `/programs/environment`
- `/program/17` to `/programs/water-and-sanitation`
- `/program/14` and `/program/16` to Gender and CBO (confirm ids with client)

## 4. Global navigation

Desktop header (sticky, solid background, not transparent over text):

```
[Logo + SDF wordmark]   Home | About ▾ | Programmes ▾ | News | Resources | Gallery | Partner With Us | Contact      [Donate button]
```

- About dropdown: Who We Are, Our Approach, Our Team, Our Partners (matches the old Quick Links: Who We Are, Our Approach, Our Team, Our Partner, Latest News, Resources & Publication, Our Gallery)
- Programmes dropdown: Health, Agriculture, Education, Livelihood, Gender, Environment, CBO, Water and Sanitation
- Dropdown opens on hover and on keyboard focus; closes on Escape.
- Active page is visibly marked.
- Donate is the only filled button in the header.

Mobile header (below 1024px):
- Logo left, menu button right (icon drawn as SVG, not emoji)
- Full-height slide-in panel with accordion groups for About and Programmes
- Donate and phone/email shortcuts pinned at the bottom of the panel
- Touch targets at least 44 by 44 px
- Body scroll locked while menu is open; focus trapped in panel; Escape closes

Footer (every page):
- Column 1: logo, one-line description, registration line
- Column 2: About links
- Column 3: Programme links (all 8)
- Column 4: Contact (address, emails, phone), social icons (SVG)
- Bottom bar: copyright, Privacy, Terms

## 5. Page by page blueprint

### 5.1 Home `/`
Order of sections, top to bottom:

1. **Hero.** Plain headline saying what SDF does and for whom, one supporting sentence, two buttons (Explore Our Programmes, Partner With Us). One strong real photo or a short muted looping video. Headline text comes from `INSPIRATIONAL_COPY.md`, facts from `01` section 2.
2. **Trust strip.** Four to five factual items: Established 2014, Registered Trust (16 Sep 2014), Delhi headquartered, Eight programme areas, Partners: SRNF, ONGC Foundation. Only numbers from `01` section 7.
3. **Who we are.** Short version of the About text, with image, link to `/about`.
4. **Mission and Vision.** Two side-by-side blocks (stacked on mobile).
5. **Programme areas.** Grid of 8 cards (Health, Agriculture, Education, Livelihood, Gender, Environment, CBO, Water and Sanitation), each with a real photo, one line, link.
6. **Shaping Better Futures.** Featured projects carousel or grid with filter tabs: Education and Child Care, Women Empowerment, Agriculture and Climate. Cards come from `01` section 6.9.
7. **Our Presence / Impact Snapshot.** The old site has this section (15 states, 36 districts, 2M+ lives impacted, 200 producer organisations, 600+ water resources restored, 35,000+ farmers trained with 60% women). Keep the section, but: icons are SVG not emoji; numbers come from a single data file so each can be edited or hidden; every number shows a short label; no counting animation; show only figures the client has signed off in `01` section 7.1. Programme level numbers from `01` section 7.2 appear on the relevant programme pages.
8. **Our approach.** Four pillars from `01` section 4.
9. **Story block.** One emotional story or quote from `INSPIRATIONAL_COPY.md` (only real, consented stories; otherwise a mission-led statement). The old homepage quote ("catalyst for change...") has no named speaker, so it must not be shown as a testimonial.
9b. **Latest news and gallery strip.** Two to three most recent items from `/news` (currently: ITI students training, Dec 2023; Farmers trained at Mirzapur, Feb 2024) plus a small "SDF Impact Gallery" photo strip linking to the gallery.
10. **Partners and supporters.** SRNF and ONGC Foundation logos, plus a line inviting CSR collaboration.
11. **Call to action band.** Partner With Us and Contact.
12. **Footer.**

### 5.2 About `/about`
1. Page header with short intro
2. Our story (full text, `01` section 3)
3. Mission and Vision
4. Registration and governance (registration date, trust status; leadership only once client confirms)
5. Programme areas summary
6. CTA to Approach and Team

### 5.3 Our Approach `/about/approach`
Text from `01` section 4, four pillars as cards, short "how a project runs" process: Identify need, Build community institutions, Train and equip, Link to markets or services, Hand over ownership. (This process is a presentation of the stated approach; do not add claims.)

### 5.4 Our Team `/about/team`
Card grid: photo, name, role, two-line bio. Content `[CLIENT TO SUPPLY]`. If not supplied by launch, hide the page from nav and keep the route disabled. Never show stock faces as team members.

### 5.5 Partners `/about/partners`
Logo grid (SRNF, ONGC Foundation). Text on collaboration with CSR, government agencies, international organisations, foundations and philanthropists. Link to `/partner-with-us`.

### 5.6 Gallery `/about/gallery`
Filterable photo grid by programme, lightbox viewer, video section (self-hosted MP4 or YouTube embed with privacy mode). Every image has alt text and a caption with programme and location where known. See `05_MEDIA_PROMPT.md`.

### 5.6b News `/news` and Resources `/resources`
News: card list with date, title, short text, optional photos; each item opens its own page. Seed with the two items in `01` section 5.1. Resources: downloadable PDFs (annual reports, brochures, publications) grouped by type and year; if the client supplies none by launch, show a clean "Documents available on request" state with a request form. Never leave an empty page.

### 5.7 Programmes overview `/programs`
Eight large cards, short intro on the integrated approach.

### 5.8 Programme page template `/programs/[slug]` (used 8 times)
1. Header: programme name, one-line purpose, hero image
2. Intro paragraph
3. Key figures (only verified numbers for that programme)
4. Projects list: every project from `01` as a card (title, 2 to 3 lines, optional location tag, optional "Read more" expanding the full text). No project may be dropped.
5. Related programmes
6. Partner With Us band

Content map:

| Slug | Source in `01` | Projects |
|---|---|---|
| health | 6.1 | 10 |
| agriculture | 6.2 | 12 |
| education | 6.3 | 6 |
| livelihood | 6.4 | 15 |
| gender | 6.5 | 8 listed, 2 need descriptions |
| environment | 6.6 | 17 |
| cbo | 6.7 | partial, pending client |
| water-and-sanitation | 6.8 | 5 |

Gender and CBO pages render only the confirmed items (title-only items show the title with "Details coming soon") and use a clean "More projects coming soon" state until the client supplies the rest. Do not leave them blank.

### 5.9 Partner With Us `/partner-with-us`
Audience: CSR, foundations, government. Sections: why partner with SDF (from Approach text), what we implement (eight areas), how a partnership works (stated approach, no invented process claims), documents available on request (registration, reports) with a request form, contact. No fake logos, no fake case studies.

### 5.10 Get Involved `/get-involved`
Three tabs or sections: Support our work (donation details `[CLIENT TO SUPPLY]`: bank/UPI, 80G if held), Volunteer (simple form), Careers (link to roles or "No open roles right now, send your CV to hr@sdftrust.org").
If donation details are not supplied, show "Write to us to support SDF" with the email form. Never place a dummy payment button.

### 5.11 Contact `/contact`
Form (name, email, phone optional, subject, message), address, emails, phone, embedded map of Dwarka Sector 15 (use a privacy friendly map embed or a static map image with a link), office hours `[CLIENT TO SUPPLY]`, social links.

### 5.12 Legal pages and 404
Privacy and Terms (generic but accurate, client to review). 404 has links back to Home and Programmes.

## 6. Reusable components

Header, Footer, MobileMenu, Hero, TrustStrip, ProgrammeCard, ProjectCard, FeaturedProjects (with tabs), FactTable, PillarCard (note: card, not pill), PartnerLogoGrid, Gallery with Lightbox, ContactForm, CTABand, Breadcrumbs, PageHeader, SectionHeading.

## 7. Responsive behaviour

| Width | Layout |
|---|---|
| 360 to 599 | One column, stacked sections, hamburger menu, cards full width |
| 600 to 1023 | Two columns for cards, hamburger menu |
| 1024 to 1439 | Full header, three columns for cards |
| 1440 and above | Content max width about 1200 to 1280 px, centred, four columns where useful |

Test widths: 360, 390, 414, 768, 1024, 1280, 1440, 1920. No horizontal scroll at any width. Images use responsive `srcset` and modern formats (WebP or AVIF) with explicit width and height to prevent layout shift.

## 8. SEO and technical extras

- Unique `<title>` and meta description per page. Home title: "Sustainable Development Foundation (SDF) | Health, Livelihood, Education, Delhi"
- Open Graph and Twitter card images
- `sitemap.xml`, `robots.txt`
- JSON-LD `NGO`/`Organization` schema with address and sameAs (Instagram)
- Canonical URLs, HTTPS, 301 redirects from old URLs
- Accessibility: WCAG 2.1 AA, visible focus, skip link, alt text, color contrast at least 4.5:1, reduced-motion respected
- Performance targets: Lighthouse 90+ on Performance, Accessibility, Best Practices and SEO for mobile

## 9. Optional phase 2 (do not build unless asked)

Hindi and Odia language toggle, annual reports library, searchable project map of India, newsletter, blog or field-notes section, donor dashboard.
