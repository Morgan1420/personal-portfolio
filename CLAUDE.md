# CLAUDE.md — personal-portfolio (v2)

Personal portfolio of **Jan Moran Ricardo** (Telecom & Computer Engineer · Entrepreneur).
Vue 3 + Vite single-page site, deployed on **Cloudflare** (Worker `personal-portfolio` with static assets) at janmoran.dev (canonical) and jan-moran.com.

We are rebuilding the site from scratch ("v2"). Everything currently in `src/components/` (`HelloWorld.vue`, `Hero.vue`) and the old `App.vue` / `style.css` is from the previous version and **can be deleted or replaced freely**.

---

## ⚠️ Git & deployment — read first

- **`main` auto-deploys to production** (Cloudflare is linked to it). Any push or merge to `main` goes live immediately.
- **All work happens on the `version2` branch.**
- **Never** push to `main`, merge into `main`, open a PR targeting `main`, rebase `main`, or change the default branch — unless Jan explicitly asks in that message.
- Before any git command, run `git branch --show-current` and confirm it prints `version2`. If it doesn't, stop and ask.
- Commit only when asked. Use small, descriptive commits (`feat(timeline): sliding labels`, `style(hero): button hover`).
- Don't touch Cloudflare config, DNS, or build settings.

## Commands

Check `package.json` for the exact scripts; standard Vite setup:

```bash
npm install
npm run dev       # local dev server
npm run build     # production build — must pass before saying a task is done
npm run preview   # serve the built output
npm run dev:worker  # built site + /api/contact Worker on :8787 (needs .dev.vars, see docs/CONTACT_SETUP.md)
npm run i18n      # sync src/locales/<lang>/ with the English files and report what's untranslated
```

Never run `wrangler deploy`, `wrangler secret …` or anything that logs into Cloudflare: Workers Builds deploys `main`. `npx wrangler deploy --dry-run` is fine for checking the config.

## Source of truth

| What | Where |
|---|---|
| Visual design, tokens, component specs | `DESIGN.md` |
| Experience timeline logic (the complex part) | `docs/TIMELINE.md` |
| Project pop-up (data schema, behaviour) | `docs/PROJECT_POPUP.md` |
| Education pop-up (data, behaviour) | `docs/EDUCATION_POPUP.md` |
| Experience pop-up (data schema, behaviour) | `docs/EXPERIENCE_POPUP.md` |
| Projects section | `docs/PROJECTS_SECTION.md` |
| Phone layout | part 1 (navbar, menu, hero, About) `docs/PHONE_PART1.md`; part 2 (Experience) `docs/PHONE_PART2_EXPERIENCE.md`; part 3 (Projects, Achievements, Skills) `docs/PHONE_PART3.md`; part 4 (Contact, footer) `docs/PHONE_PART4_CONTACT.md`; refs `docs/design-reference/PhoneHome.dc.html`, `PhoneMenu.dc.html` |
| Content data | `src/assets/JSONs/experience.json` (work boxes + experience pop-ups), `src/assets/JSONs/education.json` (degrees: timeline lanes, About, education pop-ups), `src/assets/JSONs/projects/<id>.json` (one per project), `src/assets/JSONs/achievements.json`, `src/assets/JSONs/skills.json`, `src/assets/JSONs/languages.json` |
| Achievements section | `docs/ACHIEVEMENTS_SECTION.md` |
| Skills section | `docs/SKILLS_SECTION.md` |
| Contact section + footer | `docs/CONTACT_SECTION.md`; backend setup and checklist `docs/CONTACT_SETUP.md` |
| Languages (menu levels, About pop-overs, DE/LT notice) | `docs/LANGUAGES.md`; data `src/assets/JSONs/languages.json` (notice texts are Jan's — never translate or edit them) |
| Translations (CA, ES) | `docs/TRANSLATING.md`; interface text `src/locales/<lang>/ui.json`, content texts `src/locales/<lang>/<same path as the English JSON>` |
| Project assets | `public/projects/<id>/` — no heavy videos: they go on YouTube |
| Achievement photos | `public/achievements/` |
| Open questions | `docs/TODO.md` |
| Design reference (working prototype) | `docs/design-reference/portfolio-v2.dc.html` |
| Old requirements | `website_requisites.md` — older notes; if it conflicts with `DESIGN.md`, `DESIGN.md` wins |

The design was iterated in a visual prototype first. `docs/design-reference/portfolio-v2.dc.html` is that prototype's source: plain HTML with inline styles plus a small template syntax (`{{hole}}`, `<sc-for>`, `<sc-if>`, a `class Component extends DCLogic` script). It is **reference only** — never import or ship it. When porting a section, read its markup there for exact values (sizes, colours, spacing, copy) and translate it into idiomatic Vue.

## Tech conventions

- **Vue 3, Composition API, `<script setup>`**, plain JavaScript (no TypeScript unless Jan asks).
- **No UI framework, no CSS framework** (no Tailwind/Vuetify/etc.). Plain CSS with the tokens in `src/styles/tokens.css`.
- Component styles are `<style scoped>`; anything global lives in `src/styles/`.
- Always use tokens (`var(--color-accent)`, `var(--radius-card)`…), never raw hex values in components. If a value is missing from the tokens, add it to `tokens.css` and `DESIGN.md` together.
- Icons: small inline-SVG Vue components (stroke icons, `currentColor`, `aria-hidden="true"`). For GitHub / LinkedIn / YouTube use the official brand marks (e.g. from Simple Icons), not hand-drawn imitations.
- Fonts: Google Fonts — Bricolage Grotesque (500, 700), Inter (400, 500, 600), JetBrains Mono (400, 500, 700). Load once in `index.html` with `preconnect`.
- Content comes from the JSON files — don't hard-code experience/project/education text in components.
- No new dependencies without asking.
- **No hard-coded interface text.** Every visible or aria text goes through `t('key')` from `src/i18n/index.js`, with the English in `src/locales/en/ui.json` (then `npm run i18n`). Dates via `formatMonth` / `formatRange` / `formatDuration` in `utils/dates.js`. Content JSONs are read through `src/i18n/content.js`, never imported directly.

### Target structure

```
src/
  App.vue                     # page composition: NavBar + sections + footer + EventPopover + DetailModal
  main.js
  styles/
    tokens.css                # design tokens (CSS custom properties)
    base.css                  # reset, body, typography defaults, focus styles, reduced motion
  assets/
    images/  JSONs/  CV_JanMoran_En.pdf  CV_JanMoran_Ca.pdf  hero.png
  components/
    layout/    NavBar.vue  PhoneMenu.vue  PhoneOnlyNotice.vue  LanguagePicker.vue  LanguageNotice.vue  SiteFooter.vue
    about/     LanguageChips.vue
    sections/  HeroSection.vue  AboutSection.vue  ExperienceSection.vue
               ProjectsSection.vue  AchievementsSection.vue  SkillsSection.vue
               GallerySection.vue  ContactSection.vue
    timeline/  ExperienceTimeline.vue  TimelineLane.vue  WorkBox.vue
               ProjectBox.vue  TimelineAxis.vue  EdgeScrollZone.vue
    project/   ProjectDetail.vue  ProjectMedia.vue  YouTubeLite.vue  ProjectMiniTimeline.vue
               PinnedProjectCard.vue  ProjectCarousel.vue  ProjectCarouselItem.vue  ProjectSkillChips.vue  PhoneProjects.vue
    education/ EducationDetail.vue  EducationYears.vue  EducationInternships.vue  EducationSidequests.vue
    experience/ ExperienceDetail.vue  ExperienceCards.vue
    achievements/  AwardCard.vue  EventRow.vue  EventChip.vue  EventPopover.vue  PhoneAchievements.vue
    skills/    SkillMarqueeRow.vue  SkillChip.vue  PhoneSkillRow.vue
    contact/   ContactForm.vue  TurnstileWidget.vue
    ui/        BaseButton.vue  IconButton.vue  SectionHeader.vue  DetailModal.vue  DetailHeader.vue  DetailFacts.vue
               DetailProjectGrid.vue  DetailSkillsCard.vue  DetailPager.vue  icons/
  i18n/
    index.js                  # page language (?lang → saved → browser → en), t(), <html lang>, page title
    content.js  overlay.js    # content JSONs with the page language's texts laid over the English
    cv.js                     # the CV in the page language, if it exists
  locales/
    en/ui.json                # English interface text (the source)
    ca/  es/                  # ui.json + text-only twins of the content JSONs, written by Jan
  composables/
    useTimelineScale.js       # dates → x positions (pure, unit-testable)
    useSlidingLabels.js       # keeps box labels on screen while scrolling
    useEdgeScroll.js          # hover-edge scrolling, step buttons, drag-to-scroll
    useDetailModal.js         # open/switch/close state and #project/<id>, #education/<id>, #experience/<id> history
    useProjects.js            # loads and validates the project JSONs
    useAchievements.js        # loads achievements.json: sorting, years label, won flag
    useEducation.js           # loads education.json: years, internships, sidequests, skills gained
    useExperience.js          # experience pop-up: logos, role projects, "at the same time", skills gained
    useEventPopover.js        # the pop-over shared by the achievement and skill chips
    useSkills.js              # merges every skills source: aliases, uses, rows
    useMarquee.js             # shared auto-scroll loop: skills rows + projects carousel
    usePhone.js               # the shared ≤ 700px phone flag (same breakpoint as the CSS)
    useLanguage.js            # languages.json, chosen language (localStorage), DE/LT notice (every time; closing goes back to English)
  utils/                      # dates.js (shared with the timeline), media.js, sendContact.js
worker/                       # Cloudflare Worker: index.js (routes /api/*, else static assets), contact.js
wrangler.jsonc                # Worker config: assets, run_worker_first, SEND_EMAIL binding
```

This is a guide, not a contract — keep it simple and don't over-split.

## Section status

| # | Section | Status | Notes |
|---|---|---|---|
| — | NavBar | ✅ Final | Language picker with levels |
| — | Languages | ✅ Final | Menu levels, About language chips (switch the language), DE/LT notice. See `docs/LANGUAGES.md` |
| — | Phone part 1 | ✅ Final | Navbar + menu, photo hero, About (≤ 700px). See `docs/PHONE_PART1.md`, DESIGN.md "Phone" |
| — | Phone part 2 | ✅ Final | Experience as foldable cards (≤ 700px). See `docs/PHONE_PART2_EXPERIENCE.md` |
| — | Phone part 3 | ✅ Final | Projects, Achievements, Skills; no Gallery on phone (≤ 700px). See `docs/PHONE_PART3.md` |
| — | Phone part 4 | ✅ Final | Contact + footer (≤ 700px). See `docs/PHONE_PART4_CONTACT.md`. **The phone version is done** (pop-ups: "use a computer" notice until v3) |
| — | Translations | 🟡 Set up | CA / ES files exist, texts still English until Jan writes them. See `docs/TRANSLATING.md` |
| — | Hero | ✅ Final | Full-screen, stable hover animations |
| 01 | About | ✅ Final | |
| 02 | Experience timeline | ✅ Final | See `docs/TIMELINE.md` |
| 03 | Projects | ✅ Final | Pinned cards + carousel. See `docs/PROJECTS_SECTION.md` |
| 04 | Achievements | ✅ Final | Award cards + chip rows + pop-over. See `docs/ACHIEVEMENTS_SECTION.md` |
| 05 | Skills | ✅ Final | 5 marquee rows + shared pop-over. See `docs/SKILLS_SECTION.md` |
| 06 | Gallery | 🟡 Draft | |
| 07 | Contact + footer | ✅ Final | Form → `/api/contact` in the site's Worker. See `docs/CONTACT_SECTION.md`, setup `docs/CONTACT_SETUP.md` |
| — | Project pop-up | ✅ Final | See `docs/PROJECT_POPUP.md` |
| — | Education pop-up | ✅ Final | See `docs/EDUCATION_POPUP.md` |
| — | Experience pop-up | ✅ Final | See `docs/EXPERIENCE_POPUP.md` |

Port ✅ sections faithfully. For 🟡/⬜ sections, build a simple version that matches the design reference but expect it to change — don't over-engineer.

## Content rules

- Never invent facts, numbers, dates or quotes. Missing content is a visible placeholder in square brackets, e.g. `[Project image]`, `[Dates]`.
- The language picker shows EN / CA / ES / DE / LT. Catalan and Spanish are translated by Jan in `src/locales/` (never machine-translate, never write translations for him); German and Lithuanian show the English site with their notice.
- The CV download links to `src/assets/CV_JanMoran_<Lang>.pdf` (`Ca`, `Es`…) when it exists, else `src/assets/CV_JanMoran_En.pdf` (`src/i18n/cv.js`).

## Accessibility & quality bar (every change)

- Real elements: `<button>` for actions, `<a href>` for navigation. Never `@click` on a `div`/`span`.
- Icon-only buttons get `aria-label`. Decorative SVGs get `aria-hidden="true"`.
- Touch targets ≥ 44px. Text contrast ≥ 4.5:1 (the palette in `DESIGN.md` already passes — don't lighten greys).
- Visible `:focus-visible` styles; hover effects also apply on focus.
- Respect `prefers-reduced-motion` (disable transitions/animations, keep the end state).
- Layout works from **360px to 1920px**; check at 390px and 1440px.

## Definition of done

1. `npm run build` passes with no warnings you introduced.
2. Checked in the browser at 390px and 1440px widths.
3. Keyboard: Tab order is sensible, focus is visible, Esc closes pop-ups/menus.
4. Matches `DESIGN.md` (and the reference file) for values and behaviour.
5. Still on `version2`; nothing pushed to `main`.
