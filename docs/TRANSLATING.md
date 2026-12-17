# Translating the site

Every text is written by Jan — nothing is machine-translated. English is the source; every other language is a folder of files with the same texts to rewrite.

## Where things are

```
src/assets/JSONs/            English content + everything that isn't text (dates, links, images, skills, ids)
src/locales/en/ui.json       English interface text: nav, headings, buttons, labels, dates
src/locales/ca/              Catalan — the same texts, to translate
  ui.json                    interface text
  experience.json            only the texts of src/assets/JSONs/experience.json
  education.json  achievements.json  skills.json  languages.json
  projects/<id>.json         only the texts of each project
src/locales/es/              Spanish — same layout
```

A language is **translated** when `src/locales/<id>/` exists. Languages without a folder (German and Lithuanian for now) show the English site, plus their notice.

## How to translate

1. Open a file in `src/locales/ca/` (or `es/`). It holds the English texts — rewrite each value in Catalan.
2. Change only the values. `id`, `src` and `url` lines are there to match items with the English file: leave them.
3. **Write it your way.** Lists of paragraphs (`overview`, `tasks`) can have a different number of paragraphs and any order. Anything you leave empty (`""` or `[]`) or delete shows in English.
4. In `ui.json`, keep `{name}`-style placeholders as they are — the site fills them in. `{ "one": …, "other": … }` are the singular and plural forms ("1 mes" / "3 mesos").
5. Check it with `npm run dev` and `?lang=ca` at the end of the address.

## Keeping files in step

```bash
npm run i18n               # after changing English: adds new texts, drops removed ones, keeps your translations
npm run i18n -- --list     # also lists every text that is still in English
npm run i18n -- --add de   # start a new language (creates src/locales/de/ with the English texts)
```

The report shows, per file, how many texts are translated (`12/36 translated`). A text that is identical to English counts as not translated — proper names (BitSpace, HackUPC) will always show up there; that's fine.

A new project only needs its English file in `src/assets/JSONs/projects/`; `npm run i18n` creates its twins.

## The CV

The CVs are `src/assets/CV_JanMoran_<Lang>.pdf`: `En` (the default), `Ca`, `Es`… Each language's site links to its own CV when the file exists, and to `CV_JanMoran_En.pdf` otherwise — so adding `CV_JanMoran_Es.pdf` is all the Spanish site needs.

## How the site picks the language

1. A `?lang=ca` link (it's also remembered),
2. else the language the visitor chose before,
3. else the browser's language (the first of its languages that the site has),
4. else English.

Choosing another language reloads the page in it, at the same place and with the same pop-up open; the address gets `?lang=<id>` so it can be shared. Between English, German and Lithuanian (all English text) nothing reloads.

## Not translated (on purpose, for now)

- **Skill names** ("Computer vision") — they're also how projects and the Skills section are linked. Their `note` is translated.
- **Names**: organisations, institutions, contests, places, people.
- The German and Lithuanian notice texts live in `src/assets/JSONs/languages.json` and are Jan's own; nobody else edits them.
