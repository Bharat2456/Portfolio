# Owner guide: run, change and publish the portfolio

Your portfolio website with a light community layer. Two themes: dark (the default, black and red) and light (black and stone, a completely different layout), with a switch in the top bar. Each project page has its own theme.
Anything you still want to review is listed in `docs/PLACEHOLDERS.md`.

Also read: `PLACEHOLDERS.md` (what to review) and `LAUNCH-CHECKLIST.md` (before you share the link), both in this folder.

---

## 1. Run it on your Windows computer

**Once only.** Open PowerShell (Start menu, type `PowerShell`) and run:

```powershell
winget install OpenJS.NodeJS.LTS
winget install Git.Git
```

Close PowerShell and open it again. Check both work:

```powershell
node -v
git --version
```

`node -v` must show 22.23.4 or higher (24 is fine). If it is lower, run `winget upgrade OpenJS.NodeJS.LTS`.

**Unzip the project.** Change the path if your ZIP is somewhere else:

```powershell
Expand-Archive "$HOME\Downloads\builder-portfolio.zip" -DestinationPath "$HOME\Documents"
cd "$HOME\Documents\builder-portfolio"
npm.cmd install
npm.cmd run dev
```

Open <http://localhost:4321> in your browser. Edit a file, save, and the page updates. Press `Ctrl + C` in PowerShell to stop.

(`npm.cmd` avoids a common Windows "running scripts is disabled" error.)

---

## 2. Change your details

Open any file with Notepad, for example `notepad src\content\en\profile.ts`.
Change only the text inside the quotes. Keep the quotes and commas.
If your text has an apostrophe, keep double quotes around it: `"I'm learning"`.

| What | File |
| --- | --- |
| Name, headline, about, skills, timeline, community rules, reply time | `src\content\en\profile.ts` |
| Website address, form IDs, LinkedIn, BuildAegis link | `src\site.config.ts` |
| Button and menu words | `src\i18n\ui.ts` |
| Privacy, Terms, Disclaimer | `src\content\legal\en\` |

**Your photos:** `src\assets\photo\bharat-dark.webp` is shown in the dark theme and `bharat-new.webp` (the black-and-white portrait) in the light theme. Both have transparent backgrounds so they sit in front of the giant word. Replace them with the same names, or set `photoFile` (light) and `photoFileDark` (dark) in `profile.ts`.

**Find what is left:** `npm.cmd run placeholders`

---

## 3. Add a project

Each project comes as a "portfolio pack" (see `Project-Pack-Prompt.txt`). The example uses the name `my-project`. Use small letters and dashes.

1. Copy the pack's `page` folder to `public\projects\my-project\`. In `page\script.js` and `index.html`, "All projects" should point to `/projects/` (already so in the packs I add).
2. Copy the pack's `grid.webp` to `src\assets\screenshots\my-project\thumbnail.png`.
3. Make the card file:

```powershell
Copy-Item src\content\projects\en\_TEMPLATE.md src\content\projects\en\my-project.md
New-Item -ItemType Directory src\assets\screenshots\my-project
notepad src\content\projects\en\my-project.md
```

4. In `astro.config.mjs`, add `'my-project'` to the `customPages` list so it appears in the sitemap.

In the card file: `status` is `localhost`, `live`, `beta` or `soon`. `featured: true` makes it show on the home page, and `order` sets the sequence. `financeRelated: true` adds the "not investment advice" notice.

Rules for every project page: no "Current status" section, and "What comes next" goes under "Points to be noted:" in the Disclaimer.

To remove a project, delete its `.md` card file, its `src\assets\screenshots\` folder and its `public\projects\` folder (and its name in `astro.config.mjs`).

## 3b. Add a certification

1. Put the certificate's picture (a `.webp`, `.png` or `.jpg`) in `src\assets\certificates\`.
2. Open `src\content\en\certifications.ts` and copy one block. Change the title, issuer, date (`YYYY-MM-DD`), the picture's file name, the two short paragraphs and the skills.
3. Add any new skills to the lists in `src\content\en\profile.ts` (`homeSkills` and `skills`) so the skill set matches.
4. Run `npm run build` and `npm run check-links`. The page sorts by date by itself, and the numbers on Home and About update on their own.

**Before adding a picture, hide anything private** (ID numbers, phone numbers, emails).

## 4. Screenshots

Screenshots live inside each project's page folder (`public\projects\my-project\assets\img\`), and come from the project's pack. **Before adding a screenshot, hide emails, names, keys, account numbers and any source code.**

## 6. Connect the forms (Formspree)

1. Sign up at <https://formspree.io> with **bwagh769@gmail.com** and verify it. Messages from the "Talk to me" form are delivered to that inbox. (This is the only way the form can reach your inbox: the website cannot send email by itself, so until you do this step the form says it is not connected yet.) Your email is shown on the Talk to me page and the home page behind a "Reveal email" button (it is only put together when a visitor clicks, so spam robots do not find it). It is set in `src\site.config.ts`.
2. Create one form called "Contact". (Already done: the form ID is `mwlbrzno` in `src\site.config.ts`.)
3. The form has an address like `https://formspree.io/f/abcdwxyz`. The last part is the form ID.
4. Put it in `src\site.config.ts` as `contactFormId`.

A form ID is public by design, so it is not a secret. The free plan currently starts at 50 submissions a month, and free accounts see the last 30 days, so save anything you need.

The community is BuildAegis on WhatsApp (link in `src\site.config.ts`). There is no email newsletter. Note: a WhatsApp *Channel* is one-way (you post, people follow). For members to chat, also create a WhatsApp Community or group and swap the link.

Spam protection: a hidden "honeypot" field, plus Formspree's own filtering.

---

## 7. Put it on GitHub

Create an **empty** repository at <https://github.com/new> named `builder-portfolio` (no README, no .gitignore). Then:

```powershell
cd "$HOME\Documents\builder-portfolio"
git config --global user.name "Your Name"
git config --global user.email "YOUR-GITHUB-NOREPLY-EMAIL"
git init -b main
git add .
git commit -m "First version of my portfolio"
git remote add origin https://github.com/YOUR-USERNAME/builder-portfolio.git
git push -u origin main
```

Your no-reply email is shown in GitHub under Settings, Emails (tick "Keep my email addresses private"). A browser window may open to sign you in.

Use these commands rather than dragging files into the GitHub website, which can miss hidden files such as `.nvmrc`.

## 8. Deploy on Cloudflare (free)

1. Sign in at <https://dash.cloudflare.com>.
2. Go to **Workers & Pages**, choose **Create**, then **Import a repository** (connect GitHub if asked).
3. Pick `builder-portfolio`.
4. Use these settings:
   - Project name: `builder-portfolio` (must match `"name"` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Root directory: leave as it is
5. Choose **Deploy**. When it finishes you get an address ending in `.workers.dev`.

**Then do this, or link previews will not work:** put that address in `url` in `src\site.config.ts` (no slash at the end), and push:

```powershell
git add .
git commit -m "Set my website address"
git push
```

Every `git push` publishes again automatically. Cloudflare's button names change from time to time.

If you end up in the older **Pages** flow instead: build command `npm run build`, output directory `dist`.

---

## 9. Buy a domain and connect it

1. Choose a short name you can say out loud. `.com`, `.in` and `.dev` are common. Compare the **yearly renewal** price, not only the first year.
2. Buy it from Cloudflare (**Domain Registration**, at cost price) if it offers your ending. If not, buy from any well-known registrar.
3. Bought elsewhere? In Cloudflare choose **Add a domain**, pick the Free plan, and copy the two nameservers it gives you into your registrar's "Nameservers" setting. This can take up to a day.
4. Open your Worker, then **Settings**, **Domains & Routes**, **Add**, **Custom domain**. Type your domain. HTTPS is set up for you.
5. Change `url` in `src\site.config.ts` to `https://yourdomain.com`, then commit and push.

Turn on auto-renew and two-step login on both the registrar and Cloudflare.

---

## Design

The look follows your reference pictures.

- **Dark (default):** near-black page, a giant red "PORTFOLIO" word behind your photo, your name in tall white letters, red numbers, thin lines, and a red quote panel.
- **Light:** a different platform, not a recolour. A black top strip, a centred name, a giant black "BHARAT" behind your cut-out portrait on a stone background, a black band with three doors (Projects, Certifications, Community), a big quote band, a five-step strip, a row of selected projects, education and skills, and a black contact block. The pages inside (Projects, About, Certifications and so on) use the same black-and-stone style. Every project page also has a light version, shared by all of them in `public\projects\atelier-project.css` (with `atelier-project.js` and the font in `public\fonts`). The Light/Dark button in a project page's top bar and the switch on the main site stay in step. The dark look of each project page is unchanged. The light theme's code is in `src\styles\atelier.css`, and its home page parts are in `src\views\Home.astro` (the blocks marked `lt-only`).
- The theme switch (sun/moon button) remembers the visitor's choice on their own device. Dark is always the default.
- Motion: the hero letters rise one by one, your photo fades in and floats slowly, the red word and photo drift a little with the mouse, numbers count up, sections ease in as you scroll, project cards tilt and shine, the work-process steps glow in turn, the laptop in the contact band flips through your projects, and pages fade into each other. The pause button in the top bar stops all of it, and visitors who ask their device for reduced motion get a still page.
- Fonts: **Anton** (tall headings), **Allura** ("Hello, I'm" and the signature) and **Inter** (reading). All served from your own site.
- Your crown (background removed) is the logo, the browser-tab icon and the phone home-screen icon.

**Colours:** change them in `src\styles\accent.css`.


**Image rights:** make sure you are allowed to use the crown image publicly (you made it, or its licence allows it).

## Choices I made for you

- **Astro**, not Next.js: your site is mostly pages, so Astro ships very little JavaScript. It builds to plain files that Cloudflare hosts free.
- **Cloudflare**, not Vercel, because you asked for it.
- Dark is the default theme; light is a choice the visitor can make.
- Formspree, because it needs no secret key in your code.
- No analytics.
- Community link is the BuildAegis WhatsApp channel.

## Where things are

| Change | Where |
| --- | --- |
| Your name, role, intro, numbers, education, skills, process steps, quote | `src\content\en\profile.ts` |
| Button and menu words | `src\i18n\ui.ts` |
| Your photos | `src\assets\photo\bharat-dark.webp` (dark) and `bharat-new.webp` (light) |
| Colours | `src\styles\accent.css` (dark theme) and `src\styles\atelier.css` (light theme) |
| Animation code | `src\lib\motion.js` and the animation parts of `src\styles\global.css` |

- If a project is marked `featured: true` it shows on the home page (and in the laptop in the contact band).

## Adding Marathi or Hindi later

Text is already separated by language. For Marathi (`mr`): add an `mr` block in `src\i18n\ui.ts`; copy `content\en` to `content\mr` and the `en` folders in `projects` and `legal` to `mr`; register the profile in `src\lib\content.ts`; add page files under `src\pages\mr\`. The fonts need a Devanagari font added too. This step needs some coding, so ask for help when you get there.

## Analytics (optional, off now)

Cloudflare Web Analytics is cookie-free and records page views, referring sites, country, browser and device type, and page speed. To use it: turn it on in Cloudflare, then in `public\_headers` add `https://static.cloudflareinsights.com` after `script-src 'self'` and `https://cloudflareinsights.com` after `connect-src 'self'`. **Update the privacy page**, which currently says there are no analytics.

## Security notes

Security headers are in `public\_headers`. If you add any outside script or image, it will be blocked until you allow it there. That is intentional.

`npm audit` may report moderate warnings in a tool used only while building (an image optimiser inside Astro). Do **not** run `npm audit fix --force`: it downgrades Astro and can break the site.

## If something goes wrong

| Problem | Fix |
| --- | --- |
| Build fails after editing | Read the message: it names the file. Usually a missing quote or comma, or a wrong image name (capitals matter). |
| Cloudflare build fails on Node version | Check the file `.nvmrc` is in your GitHub repository. |
| Deploy says the name does not match | Make the Cloudflare project name and `"name"` in `wrangler.jsonc` the same. |
| Link preview shows nothing | Set `url` in `src\site.config.ts`, push, then test again. |

## Security notes

- The site is static: no database, no login, no server code, no secrets in the code. Only the Formspree form ID is in the code, and it is public by design.
- `public\_headers` sets a strict Content Security Policy (only this site, Formspree and YouTube click-to-load), HSTS, no framing, no sniffing, and a locked-down browser permission list.
- Turn on two-step sign-in for GitHub, Cloudflare, Formspree and your Gmail. These accounts are the real way a site like this gets attacked.
- In Formspree (Settings), keep spam filtering on and, if your plan allows, restrict the form to your site address. Never share your Formspree login or put any API key in the code.
- Never commit a `.env` file (it is already ignored). Before every deploy run `npm run build` and `npm run check-links`.
- `npm audit` lists moderate notes inside `svgo` (a build-time tool). It never runs for visitors. Do not run `npm audit fix --force` because it downgrades Astro.
