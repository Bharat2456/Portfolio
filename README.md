<div align="center">

<img src="public/projects/portfolio/assets/img/crown.png" alt="Crown logo" height="130">

# Portfolio

**A fast, private builder portfolio with a dark and a light theme, project pages that each have their own look, and a community attached.**

[**Live site**](https://portfolio.bharatwagh.workers.dev/) &nbsp;·&nbsp; [**Demo video**](public/projects/portfolio/assets/demo.mp4) &nbsp;·&nbsp; [**Join BuildAegis**](https://whatsapp.com/channel/0029VbEEfQKK0IBqlE4P0G0I)

![Astro](https://img.shields.io/badge/Astro-static_site-ff5d01?logo=astro&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Hosted_on-Cloudflare-f38020?logo=cloudflare&logoColor=white)
![No tracking](https://img.shields.io/badge/Tracking-none-2ea44f)
![Security headers](https://img.shields.io/badge/Security-strict_CSP_%2B_HSTS-d9131c)
![Themes](https://img.shields.io/badge/Themes-dark_%2B_light-8c0b12)

<a href="public/projects/portfolio/assets/demo.mp4"><img src="public/projects/portfolio/assets/img/og.png" alt="Portfolio in its dark and light themes. Click to open the demo video." width="860"></a>

</div>

---

## What this is

This is the personal portfolio of **Bharat Chandrakant Wagh**, a builder and Computer Engineering student from Pune, India. It shows his projects, tells his story, lets people write to him, and is the front door of his community, **BuildAegis**.

The site is a project in its own right. It is built to be quick to read, safe by design and honest about what each project is:

- **No tracking.** No analytics, no cookies, no third-party scripts.
- **No database, no login, no server code of its own.** Every page is built ahead of time into plain files.
- **Two themes.** Dark (default, black and red) and light (black and stone). The light theme is a different editorial layout, not a recolour (project pages included), one click apart and remembered on the device.
- **Each project has its own page** with its own colours, screenshots, product tour and demo video.
- **Contact without exposing an email.** The address only appears when a visitor clicks *Reveal email*.

## Screenshots

| Home (dark) | Home (light) |
| --- | --- |
| ![Home, dark](public/projects/portfolio/assets/img/01-home-hero.webp) | ![Home, light](public/projects/portfolio/assets/img/10-light-home.webp) |

| Projects | About |
| --- | --- |
| ![Projects](public/projects/portfolio/assets/img/05-projects.webp) | ![About](public/projects/portfolio/assets/img/06-about.webp) |

| Community | Talk to me |
| --- | --- |
| ![Community](public/projects/portfolio/assets/img/07-community.webp) | ![Talk to me](public/projects/portfolio/assets/img/08-talk-to-me.webp) |

<details>
<summary>More screens, and the phone layout</summary>

| | |
| --- | --- |
| ![Selected projects](public/projects/portfolio/assets/img/02-home-projects.webp) | ![Skills, process and tools](public/projects/portfolio/assets/img/03-home-profile.webp) |
| ![Contact band](public/projects/portfolio/assets/img/04-home-contact.webp) | ![Privacy page](public/projects/portfolio/assets/img/09-privacy.webp) |

<p>
<img src="public/projects/portfolio/assets/img/13-mobile-home.webp" alt="Phone: home" width="220">
<img src="public/projects/portfolio/assets/img/14-mobile-about.webp" alt="Phone: about" width="220">
<img src="public/projects/portfolio/assets/img/15-mobile-community.webp" alt="Phone: community" width="220">
</p>

</details>

## Demo

An 80-second walk through the site: the home page, the light theme, the projects, the story, the community and the contact page. It has no sound; short captions name each part.

▶ [**Watch the demo video**](public/projects/portfolio/assets/demo.mp4) (or open the [full product-tour page](https://portfolio.bharatwagh.workers.dev/projects/portfolio/)).

## What is on the site

| Page | What it does |
| --- | --- |
| **Home** | Living hero with the PORTFOLIO word and portrait, selected projects, education, skills, process, tools, a contact band and a laptop slideshow of the work. |
| **Projects** | Every project as a numbered card. Each opens its own hand-made page. |
| **About** | The story in six short paragraphs, the freelance panel, campus ambassador roles, skills and how he works. |
| **Certifications** | Every course, webinar, competition and internship letter, oldest first, with the certificate on one side and what it was and what he took from it on the other. The sides swap row by row on a computer; on phones and tablets the picture always comes first. |
| **Community** | BuildAegis: what it is, who started it, what members get, who it is for, the rules and a join button. |
| **Talk to me** | Reveal-email button, LinkedIn, GitHub, X, Instagram and a message form. |
| **Privacy, Terms, Disclaimer** | Written in plain language, with India's DPDP Act 2023 in mind. |

## BuildAegis, the community

BuildAegis is a place for **builders and learners** to meet and stay informed. It lives on WhatsApp, not on this site, so the site stays free of logins and trackers.

- **Early updates** and behind-the-scenes news on Bharat's projects.
- **Career information:** internships, opportunities and practical guidance.
- **AI updates:** new tools and models, and what they mean for builders.
- **Coming as it grows:** competitions, hackathons, webinars and other larger activities.

Rules: no stock tips, buy or sell calls, price targets or paid groups; be respectful; no spam; content can be removed.

👉 [**Join BuildAegis on WhatsApp**](https://whatsapp.com/channel/0029VbEEfQKK0IBqlE4P0G0I)

Bharat is also a campus ambassador for Unstop, Unlox Academy, ProjectKaro, Internshala and My Job Grow, which helps bring opportunities to students.

## Tech stack

| Part | Choice |
| --- | --- |
| Framework | [Astro](https://astro.build) (static output) and the Astro sitemap integration |
| Styling | Plain CSS with colour tokens, dark and light themes |
| Scripts | Vanilla JavaScript: theme, motion, menu, reveal-email, form |
| Fonts | Anton, Allura and Inter, self-hosted through Fontsource (no Google Fonts requests) |
| Hosting | Cloudflare Workers static assets (`wrangler`) |
| Contact form | Formspree (one public form ID, no secrets) |
| Quality checks | Link checker script, axe accessibility checks, strict security headers |

## Security and privacy by design

- A strict **Content Security Policy**: only this site, Formspree and click-to-load YouTube are allowed. No inline scripts and no inline styles.
- **HSTS, no framing, no content sniffing, no cross-origin leaks,** and a short list of allowed browser features (`public/_headers`).
- The contact form posts **only** to Formspree, with a hidden spam trap, a cool-down between sends and length limits.
- The **email address is never written in any page.** It is assembled only when someone clicks the button.
- **No secrets in the code.** The only identifier is the public Formspree form ID.
- Source is built so a page can only load what it needs: `npm run check-links` fails if a link is broken or an email address appears in a page.
- A [`security.txt`](public/.well-known/security.txt) tells researchers how to report a problem.

Found a security problem? Please use the [contact page](https://portfolio.bharatwagh.workers.dev/contact/) and give a little time to fix it before sharing it.

## Project structure

```text
src/
  site.config.ts        site address, form ID, social links, community link
  content/en/profile.ts name, story, skills, tools, community text
  content/projects/en/  one small card file per project
  content/legal/en/     privacy, terms, disclaimer
  views/ components/    pages and building blocks
  styles/ lib/          design system, motion, theme, forms
public/
  projects/<name>/      each project's own hand-made page and assets
  _headers              security headers
docs/                   owner guide, placeholder list, launch checklist
scripts/check-links.mjs link and email check
```

## Run it locally

Needs **Node.js 22.23.4 or newer**.

```bash
npm ci               # install exact versions
npm run dev          # local site at http://localhost:4321
npm run build        # build to ./dist
npm run check-links  # fail on broken links or a written-out email address
```

## Deploy (GitHub to Cloudflare)

1. Push the repository to GitHub.
2. In Cloudflare, create a Workers project from the repository.
3. Build command `npm run build`, deploy command `npx wrangler deploy`.
4. Set the address in `src/site.config.ts` and the Formspree form ID.

The step-by-step version for Windows is in the [owner guide](docs/OWNER-GUIDE.md).

## Add a project

## Projects

| # | Project | Status |
|---|---|---|
| 01 | Portfolio (this site) | Live |
| 02 | Caelora | Working on localhost |
| 03 | VdoEdits | Working on localhost |
| 04 | StockMarketLab | Working on localhost |
| 05 | AgentFlow | Working on localhost |
| 06 | ReverseIt | Live on Vercel, open source |
| 07 | Bharat's Content Studio | Live on Vercel, open source |
| 08 | IdeaInspector | Live on Vercel, open source |

The number on the home page ("Working projects") counts the project files automatically, and `npm run check-links` fails if it ever disagrees with the Projects page, the built pages or the sitemap.

Adding a project takes three things: a card file in `src/content/projects/en/`, its own page folder in `public/projects/<name>/`, and its name in `customPages` in `astro.config.mjs`. Pages follow one pattern: dark hero, moving tape, product tour with screenshots, how it is built, **Points to be noted:**, credits. The [owner guide](docs/OWNER-GUIDE.md) explains it.

## Roadmap

- [x] Dark and light themes
- [x] Project pages with their own looks
- [x] BuildAegis community
- [x] Contact form with reveal-email and spam protection
- [x] AgentFlow project page
- [ ] More project pages
- [ ] Certificates page
- [ ] BuildAegis programs: competitions, hackathons, webinars

## Docs

- [Owner guide](docs/OWNER-GUIDE.md): run, change and publish the site
- [Launch checklist](docs/LAUNCH-CHECKLIST.md)
- [What is left to review](docs/PLACEHOLDERS.md)

## Author

**Bharat Chandrakant Wagh**, Pune, India · [LinkedIn](https://www.linkedin.com/in/bharat-wagh-96b3082a8/) · [GitHub](https://github.com/Bharat2456) · [X](https://x.com/BharatWagh1010) · [Instagram](https://www.instagram.com/doppelganger.bharat/) · [Talk to me](https://portfolio.bharatwagh.workers.dev/contact/)

## Licence

Copyright © 2026 Bharat Chandrakant Wagh. **All rights reserved.** The text, photos, logos and design are the author's own work. The code is shared for reading and learning. Please ask before reusing it. Third-party parts keep their own licences: Astro (MIT) and the Anton, Allura, Inter and Marcellus fonts (SIL Open Font License 1.1).
