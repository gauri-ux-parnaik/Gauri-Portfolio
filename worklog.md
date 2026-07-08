# Portfolio Clone — Work Log

Source site: https://gauriparnaik8.wixsite.com/my-site
Goal: Recreate Gauri's portfolio (Home, My Work, About, Contact) as a single-route Next.js app with client-side page switching. Leave image/personal assets as placeholders for the user to upload.

---
Task ID: 1
Agent: main (Z.ai Code)
Task: Analyze the source Wix portfolio and document the full design spec (fonts, colors, layout, wording) across all 4 pages.

Work Log:
- Used agent-browser to open and screenshot the home page (viewport + full page).
- Used web-reader (page_reader) to extract raw HTML/text for home, myworks, about, contact pages.
- Used VLM (glm-4.6v) to analyze every screenshot for layout, colors, typography, spacing, and exact wording.
- Inspected the Wix HTML CSS to identify fonts: primary = "Madefor-Text", plus "poppins" / "poppins-semibold" loaded. Decided to use Google Font **Poppins** (300-800) as the closest free equivalent and faithful match.

Stage Summary:
- 4 pages identified: Home (/), My Work (/myworks), About (/about), Contact (/contact). Nav: Home, My Work, About, Contact. Header: blue square logo mark + "Gauri". Footer: right-aligned "Get in Touch" + LinkedIn & Instagram icons.
- Palette: white background; warm cream/beige accent sections (#F4EDE2 family); blue accent for logo mark, divider lines, primary buttons, links/icons; near-black ink text (#1A1A1A) + soft gray secondary text.
- Typography: clean geometric sans-serif (Poppins). Hierarchy: huge extrabold hero word ("Design Researcher"), medium "Meet your", bold section heads, regular body, medium nav.
- All wording captured verbatim for every page (see lib/portfolio-data.ts).
- Constraint: only `/` route may be user-visible => implement client-side page switching inside page.tsx.
- Images (profile photo, project thumbnails) will be left as styled placeholders for the user to upload.

---
Task ID: 2
Agent: main (Z.ai Code)
Task: Build the entire Next.js portfolio codebase (4 pages, shared components, contact API + Prisma) and verify it end-to-end.

Work Log:
- Established design system in src/app/globals.css: Poppins font, palette tokens (ink #181818, ink-soft #5f5f5f, cream #f4ede2, sand #ece2d2, blue #2d5bff, blue-dark #1f43d6, hairline #e7e1d4) registered as concrete @theme colors. Dark-mode overrides included.
- layout.tsx: Poppins via next/font (weights 300-800), metadata "Gauri | Design Researcher".
- src/lib/portfolio-data.ts: single source of truth for all copy — name, tagline, hero lines, socials, 9 projects (1 featured + 8), and the About-page narrative. Image paths point to /public/images/* (placeholders).
- Shared components (src/components/portfolio/): ImagePlaceholder (renders elegant empty state until a real image is dropped at the path), SectionLabel (blue square mark + label), Tag (blue pill), SocialLinks/SocialIcon (LinkedIn + Instagram via lucide), Header (sticky, blue-square logo + nav, active state, mobile menu), Footer (right-aligned "Get in Touch" + social icons, mt-auto for sticky-footer behavior).
- Page components (src/components/portfolio/pages/): HomePage (two-column hero — cream profile card + huge "Design Researcher" headline + CTA buttons), WorkPage ("My Work" title, featured card, 8 project cards with category banners + tag pills + image placeholders, CTA), AboutPage (portrait + intro, My Story TL;DR, 5 numbered narrative sections, cream Contact CTA), ContactPage (form: First/Last Name, Email, Subject, Message, Send — posts to /api/contact, shows loading/sent states + toast).
- src/components/portfolio/portfolio-app.tsx: client-side page switching (state + URL hash), AnimatePresence transitions, sticky-footer layout (min-h-screen flex flex-col). page.tsx renders <PortfolioApp/>.
- Backend: prisma/schema.prisma added ContactMessage model; `bun run db:push` applied. src/app/api/contact/route.ts validates + persists submissions.
- public/images/README.md documents exactly which image files to drop in (profile.jpg, about.jpg, work/featured.jpg, work/p1..p8.jpg).

Verification (agent-browser + VLM, single active session):
- CSS tokens confirmed applied in browser: --color-cream #f4ede2, --color-blue #2d5bff, --color-ink #181818, body font-family "Poppins". (Required a fix: initial @theme-inline var-indirection for the custom palette was not emitting utilities; switched to concrete @theme block — resolved.)
- Home page VLM: clean, professional; cream card + blue accents + Poppins + all elements present, no problems.
- My Work / About / Contact pages VLM: all render correctly, no broken layout/overlaps/missing content.
- Navigation: Home/My Work/About/Contact switching works (client-side).
- Contact form: filled + submitted → button shows "Sent" ✓, success toast ✓, message persisted to SQLite (verified via Prisma query: Jane Doe / jane@example.com / "Hello from the verification test!").
- `bun run lint` clean (0 errors).

Stage Summary:
- Full portfolio codebase complete and verified working end-to-end across all 4 "pages" (single / route, client-side switching).
- All copy matches the source site verbatim; design faithfully recreates the Wix original (Poppins, warm-cream + blue palette, minimalist editorial layout).
- Personal images left as styled placeholders with a README telling the user exactly which files to drop into /public/images/.
- Contact form is fully functional (API + Prisma persistence).
- Dev server runs on port 3000; note: in this sandbox background processes are terminated between tool calls, so the server may need to be (re)started for live preview — `bun run dev`.
