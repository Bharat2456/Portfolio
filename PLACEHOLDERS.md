# Placeholder checklist

Run `npm.cmd run placeholders` any time to list the lines that still say [ADD].

## `src\content\en\profile.ts`
- [x] Your name
- [ ] Headline (a suggestion is filled in; make sure it is true for you)
- [ ] One-line positioning
- [x] Photos (done: `bharat-dark.png` for the dark theme, `bharat.png` for the light theme; both transparent)
- [ ] "What I do": 3 blocks
- [ ] Story: role or studies, why you started, current focus, what matters, one personal detail
- [ ] Skills: languages, tools, strengths
- [ ] Working style: 3 lines (edit so they are true)
- [ ] Timeline: 3 entries (or delete them)
- [ ] Expected reply time
- [ ] Community: what it is and who it is for (check the wording)

## `src\site.config.ts`
- [ ] Website address
- [ ] Contact form ID
- [ ] Sign-up form ID
- [x] LinkedIn address (done)
- [x] GitHub address (done)
- [ ] Community platform names and links (may stay empty, showing "coming soon")

## Caelora (page: `public\projects\caelora\index.html`, card: `src\content\projects\en\caelora.md`)
- [ ] The page is finished from your pack. Read it once and edit any wording you want in `index.html`
- [ ] Link previews: after you know your real web address, set `og:image` in `index.html` to the full address, e.g. `https://YOUR-SITE/projects/caelora/assets/img/og.png`
- [ ] Status is shown as "Working on localhost"; change it in `index.html` and `caelora.md` if that changes

## VdoEdits (page: `public\projects\vdoedits\index.html`, card: `src\content\projects\en\vdoedits.md`)
- [ ] Read the page once and edit any wording you want in `index.html`
- [ ] "What I learned" and the AI-help line are drafts from the pack: make them yours
- [ ] Credits: the pack's `project.json` mentions OpenChatCut (AGPL-3.0, "started from it as an idea, no code copied") and the FFmpeg licence of the build you ship. Confirm both, then add them to the Credits list on the page if you want them shown
- [ ] Link previews: set `og:image` in `index.html` to the full address once your site is live

## StockMarketLab (page: `public\projects\stockmarketlab\index.html`, card: `src\content\projects\en\stockmarketlab.md`)
- [ ] Read the page once, especially "What I learned" (written from your notes and the app's features), and edit any wording you want in `index.html`
- [ ] Link previews: set `og:image` in `index.html` to the full address once your site is live
- [ ] The broker-data plan (Angel One and similar) is listed as a "next" item only. Edit it when you build it
- [ ] The Marcellus font licence file had its author's contact email removed (licence text and copyright name are kept)

## Posts (`src\content\posts\en\`)
- [ ] Replace or delete the 2 sample posts (their dates are samples too)

## Legal pages (`src\content\legal\en\`)
- [ ] Privacy: date, city and state, how long messages are kept, response days
- [ ] Terms: date, city for courts
- [ ] Disclaimer: date

## Other
- [ ] Confirm you may use the crown image

## Home page (new design), all in `src/content/en/profile.ts`
- [x] Numbers (3+ years, 7+ AI tools): done
- [ ] Education years and a second course or certificate (`education`)
- [ ] Skills chips (`homeSkills`) and process steps (`process`): check they sound like you
- [x] Quote: done
- [ ] Intro line (`positioning`) and tagline (`tagline`): confirm the wording
- [ ] Certificates from LinkedIn (I could not open LinkedIn): add them in `education`
