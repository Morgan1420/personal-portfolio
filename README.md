# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).



# NOTES
Possibles millores

# For V2
- Laungage changes: 
  - [~] Translate to Catalan and Spanish — system done (see docs/TRANSLATING.md); texts to write in src/locales/ca and src/locales/es (`npm run i18n` shows what's left)
  - [x] Make me understand the pop ups from the deutch and lithuanian. Default to english. — one button "I understand, back to English"; closing the notice always goes back to English
  - [x] About language pop-overs: no "read the site in…" line (clicking still switches)
  - [x] Make languake skills section also change the language
  - [x] Open the site in the browser's language; `?lang=ca` links to share a language
- [x] Make the app for phones (claude designs help)
  - [x] Part 1: navbar + menu, photo hero, About (docs/PHONE_PART1.md) — phone About shows the first and last paragraphs
  - [x] Part 2: Experience as foldable cards (docs/PHONE_PART2_EXPERIENCE.md)
  - [x] Part 3: Projects, Achievements, Skills; no Gallery on phone (docs/PHONE_PART3.md)
  - [x] Part 4: Contact and footer (docs/PHONE_PART4_CONTACT.md) — phone version done
  - About education rows no longer open the education pop-ups (redesign in v3)
  - [x] On phone, pop-ups show a "not available on phones, use a laptop" notice instead (pop-ups for phone: v3)
- Small tweaks:
  - [x] New JM logo in the navbar and as the favicon
  - [x] Contact section from the hero (and all others) should move to contact section at the end — hero Contact me now goes to #contact (desktop and phone)
  - [~] Change CV file per language — Catalan and English wired; Spanish uses the English one until CV_JanMoran_Es.pdf is in src/assets
  - [x] On the project pop ups and others, make the month say "month" or "months" instead of "mos". (the timeline keeps "mos": no room there)
  - [x] Education from the "about me" section should also point to the education pop up, let's add a small arrow on the right og them and a very slight on hover animation (the arrow moves a bit to the right and that's it).


# For future V3
- Fotos: fer grans i poder moure amb fletxes
- Afegir projectes: Salvat per la campana, mini projectes de soldadura, projectes de hackathons (mirar github)
- Afegir apadrina tic
- Contact me button del hero hauria d'apuntar a la conntact me section
- External feedback: L'andreu troba raros els bottons del hereo
- Afegir enllaços als projected de cada "achievement" (primer cal fer els projectes)
- propperly translate to deutch and lithuanian
- Dark mode
- Pop ups dels projectes, XP i educació al telèfon