# Builder portfolio

Your portfolio website with a light community layer. Dark theme only: black and crimson, taken from your crown image.
Everything marked **[ADD]** is a placeholder for you to replace.

Also read: `PLACEHOLDERS.md` (what to fill in) and `LAUNCH-CHECKLIST.md` (before you share the link).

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
| Website address, form IDs, LinkedIn, community links | `src\site.config.ts` |
| Button and menu words | `src\i18n\ui.ts` |
| Privacy, Terms, Disclaimer | `src\content\legal\en\` |

**Your photo:** it is in `src\assets\photo\bharat.jpg`, cleaned up from your screenshot. If you have the original picture, it will look sharper: copy it into the same folder (a tall 4:5 photo looks best) and set `photoFile` in `profile.ts` to its exact name.

**Find what is left:** `npm.cmd run placeholders`

---

## 3. Add a product

The example uses the name `my-product`. Use small letters and dashes. The file name becomes the web address.

```powershell
Copy-Item src\content\projects\en\_TEMPLATE.md src\content\projects\en\my-product.md
New-Item -ItemType Directory src\assets\screenshots\my-product
Copy-Item src\assets\screenshots\product-one\* src\assets\screenshots\my-product\
notepad src\content\projects\en\my-product.md
```

The copied pictures are stand-ins so the site keeps working. In Notepad:

- `status`: `live`, `beta`, `soon` or `prototype`.
- `featured: true` makes it circle the crown on the home page. `order` sets the sequence. About 5 to 8 looks best.
- `financeRelated: true` for anything about stocks or markets. It adds the "not investment advice" notice.
- `youtubeId`: only the 11 characters after `v=` in the video link. For `https://youtu.be/XXXXXXXXXXX` it is the part after the slash. The video can be "Unlisted", not "Private".
- Instead of YouTube you can play a video from your own site: put the `.mp4` in `public\projects\your-product\` and set `demoVideo: /projects/your-product/demo.mp4` (plus `demoPoster`). Keep it under about 20 MB. `sampleNotice`, `disclaimer`, `credits` and `ogImage` are optional extras. `src\content\projects\en\caelora.md` is different: it uses `customPage: true`, which means the project page is a hand-made folder `public\projects\caelora\` and the `.md` file only feeds the card. Project pages never have a "Current status" section; "What comes next" goes under "Points to be noted:" (`nextSteps` and `disclaimer`).

To remove a sample product, delete its `.md` file and its screenshots folder.

## 4. Add screenshots

1. Copy PNG or JPG files into `src\assets\screenshots\my-product\`.
2. In the product file, change each `file:` line to the new name, and write its `alt` (what the picture shows) and `caption`.
3. To add more, copy a block of three lines (`- file`, `alt`, `caption`) and keep the same spaces at the start of each line.

Images are shrunk and converted automatically. **Before adding a screenshot, hide emails, names, keys, account numbers and any source code.**

## 5. Add a blog post

```powershell
Copy-Item src\content\posts\en\_TEMPLATE.md src\content\posts\en\my-first-build.md
notepad src\content\posts\en\my-first-build.md
```

Set the title, date (`YYYY-MM-DD`) and summary, then write below the second `---`. Posts dated in the future still show, so use the real date.

---

## 6. Connect the forms (Formspree)

1. Sign up at <https://formspree.io> with your email address and verify it. Messages from your forms are sent to that address. Your email is never written into the website, so spammers cannot collect it from the page or from GitHub.
2. Create two forms: "Contact" and "Updates".
3. Each form has an address like `https://formspree.io/f/abcdwxyz`. The last part is the form ID.
4. Put them in `src\site.config.ts` as `contactFormId` and `signupFormId`.

A form ID is public by design, so it is not a secret. The free plan currently starts at 50 submissions a month, and free accounts see the last 30 days, so save anything you need.

The sign-up box only **collects** addresses. It does not send newsletters. Send them yourself (always with BCC), add "reply to be removed", and remove people who ask. If the list grows, move to a newsletter service and update the privacy page.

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

The image is engraved regalia: pure black, one arterial red, fine linework, arches, paint drips. The site follows it:

- One dark theme. The page is pure black, so the image has no visible edges.
- Your crown (background removed) is also the logo: top-left of every page, the browser-tab icon and the phone home-screen icon. Replace `src/assets/logo.png`, `public/logo.png`, `public/favicon.png` and `public/apple-touch-icon.png` to change it.
- A hologram crown in the centre. Your name and your projects travel on a ring behind it, from right to left: large at the sides, smaller as they pass behind the crown.
- Touch or move over the crown (cursor or finger) and water-like ripples reveal your photo, without its background. Each ripple fades by itself after about two seconds, so the crown always returns on its own. (To change the time, edit `SHOW` in `src/lib/reveal.js`.)
- Six crossing CAUTION tapes after the hero. The words travel along each tape, and every other tape runs the opposite way.
- Your photo sits in a red sci-fi frame in the "What I do" section.
- Framed cards like engraved plates, an arched photo frame like the crown's arches, diamond status marks like its jewels.
- **Grenze** (a blackletter-influenced serif) for headings, **Source Sans 3** for reading. Both are served from your own site.

**Two colour directions**

| | Colour | Why |
| --- | --- | --- |
| **A, in use** | Arterial crimson `#b80f19` | Matches the image exactly, so the page and picture read as one. Bold, yet calm on large black areas. |
| B | Coronation gold `#e0b354` | The other royal colour. Quieter and more formal, but the red crown then stands apart from the buttons. |

Switch in one file: `src\styles\accent.css`.

**Image rights:** make sure you are allowed to use the crown image publicly (you made it, or its licence allows it).

## Choices I made for you

- **Astro**, not Next.js: your site is mostly pages and writing, so Astro ships very little JavaScript. It builds to plain files that Cloudflare hosts free.
- **Cloudflare**, not Vercel, because you asked for it.
- Dark theme only, as you asked.
- The tapes are drawn by the site itself, not taken from stock photos, so there is no licence problem.
- Formspree, because it needs no secret key in your code.
- No analytics.
- Community platform names are generic until you tell me which you use.

## The ring, the reveal and the tapes

| Change | Where |
| --- | --- |
| Ring speed (bigger is faster) | `SPEED` in `src\lib\orbit.js` |
| How much of the ring shows | `ARC` in `src\lib\orbit.js` |
| Tape speed | the `--s` values (`44s`, `36s` ...) near `.tape.t1` in `src\styles\global.css` |
| Tape word | `cautionWord` in `src\i18n\ui.ts` |
| Your photo in the reveal | `src\assets\photo\cutout.png` (a picture of you with a transparent background) |
| Your photo in the red frame | `src\assets\photo\bharat.jpg` |

- The ring pauses when the mouse is over a project, and there is a "Pause motion" button.
- Visitors whose computer asks for reduced motion see the ring still. The reveal still works when they touch the crown.
- With fewer than 6 projects, cards repeat so the ring does not look empty.
- If a phone or browser cannot do WebGL, the plain crown picture stays and nothing breaks.
- Keyboard users: Tab to a project and it moves into clear view. A hidden "Reveal my photo" button appears when you Tab to it.
- To change your photo later, make a new background-free PNG (for example with remove.bg), save it as `cutout.png`, and replace `bharat.jpg` too.

## Adding Marathi or Hindi later

Text is already separated by language. For Marathi (`mr`): add an `mr` block in `src\i18n\ui.ts`; copy `content\en` to `content\mr` and the `en` folders in `projects`, `posts` and `legal` to `mr`; register the profile in `src\lib\content.ts`; add page files under `src\pages\mr\`. The fonts need a Devanagari font added too. This step needs some coding, so ask for help when you get there.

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
