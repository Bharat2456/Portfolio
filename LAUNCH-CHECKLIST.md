# Launch checklist

## Content
- [ ] `npm.cmd run placeholders` says none are left
- [ ] Every claim on the site is true
- [ ] Screenshots and videos show no source code, keys, emails or private data
- [ ] `npm.cmd run build` and then `npm.cmd run check-links` pass

## Privacy and legal
- [ ] Privacy page matches what you really collect
- [ ] Retention period and reply days are filled in
- [ ] Disclaimer page is live; finance projects show the notice
- [ ] You know how you will delete someone's data if asked (Formspree dashboard and your inbox)
- [ ] Someone who knows Indian law has read the legal pages (recommended; they are a starting draft, not legal advice)

## Forms (on the live site)
- [ ] Contact form: send a test, see "Message sent", and receive it by email
- [ ] Sign-up box: same test
- [ ] Try sending without ticking the box: the browser should stop you
- [ ] Delete your test entries

## Mobile
- [ ] Open the live site on your phone: menu, theme switch (sun and moon button), pause button, project cards, screenshots, video
- [ ] No sideways scrolling

## Share preview
- [ ] `url` in `src\site.config.ts` is your live address
- [ ] Send the link to yourself on WhatsApp: the crown picture appears
- [ ] Check with LinkedIn Post Inspector: https://www.linkedin.com/post-inspector/

## Final
- [ ] LinkedIn and community buttons open the right pages
- [ ] Run Lighthouse (in Chrome press F12, Lighthouse tab): aim for 90+
- [ ] Two-step login is on for GitHub, Cloudflare and Formspree
