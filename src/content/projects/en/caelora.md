---
title: "Caelora"
summary: "An AI lead finder and sales assistant that runs on your own laptop. It finds local businesses that could become customers, scores the fit, answers messages, books calls and follows up. No accounts and no cloud database."
status: prototype          # live, beta, soon or prototype
tech: ["Node.js 22", "SQLite", "Vanilla JavaScript", "Chrome DevTools Protocol", "Bring-your-own AI key", "WhatsApp and Instagram (optional)"]
featured: true        # true = circles the crown on the home page
order: 1              # smaller number = shown first
thumbnail: ../../../assets/screenshots/caelora/thumbnail.png
thumbnailAlt: "Caelora: Find customers. Let AI handle the replies. A dashboard window on a cream background"
youtubeId: ""         # not used: this project plays its demo from this site (see demoVideo)
demoVideo: /projects/caelora/demo.mp4
demoPoster: ../../../assets/screenshots/caelora/poster.png
ogImage: ../../../assets/screenshots/caelora/og.png
financeRelated: false   # true = shows the "not investment advice" notice
sampleNotice: "All businesses, people, phone numbers and messages in the screenshots and video are fictional sample data. AI replies and Google Maps results in the demo are simulated."
screenshots:
  - file: ../../../assets/screenshots/caelora/01-website-home.png
    alt: "Caelora website home page with a headline and an Open dashboard button"
    caption: "The Caelora website home page, with an Open dashboard button. Sample data."
  - file: ../../../assets/screenshots/caelora/02-website-how-it-works.png
    alt: "Website page titled How it works with numbered steps"
    caption: "The How it works page explains the steps from finding leads to booking calls. Sample data."
  - file: ../../../assets/screenshots/caelora/03-website-about.png
    alt: "Website About page with creator and ownership notes"
    caption: "The About page states who made Caelora and that it runs only on the owner's laptop. Sample data."
  - file: ../../../assets/screenshots/caelora/04-dashboard.png
    alt: "Dashboard with a getting-started checklist, six number cards and a message chart"
    caption: "The dashboard shows leads, replies, booked calls and a 14-day message chart (sample data). Sample data."
  - file: ../../../assets/screenshots/caelora/05-lead-finder.png
    alt: "Lead Finder form with business type, place, ideal customer and filters, and a finished search on the right"
    caption: "Lead Finder: choose a business type and place, set filters and let the AI score the fit. Sample data."
  - file: ../../../assets/screenshots/caelora/06-leads.png
    alt: "Table of leads with names, contact details, stages and fit scores"
    caption: "The Leads list with fit scores, stages and sources (sample data). Sample data."
  - file: ../../../assets/screenshots/caelora/07-lead-detail.png
    alt: "Side panel showing one lead's details and fit reason"
    caption: "A lead's detail panel with contact info, notes and the AI's reason for the fit score. Sample data."
  - file: ../../../assets/screenshots/caelora/08-pipeline.png
    alt: "Board with columns of lead cards by stage"
    caption: "The Pipeline board groups leads by stage, from to-verify to won. Sample data."
  - file: ../../../assets/screenshots/caelora/09-test-console.png
    alt: "Chat where the AI answers a price question and books a call, with a lead card at the right"
    caption: "The Test Console: a pretend customer asks the price, then books a call. The panel shows what the AI did. Sample data."
  - file: ../../../assets/screenshots/caelora/10-inbox.png
    alt: "Inbox with a chat list on the left and an open conversation on the right"
    caption: "The Inbox lists every conversation and lets the owner take over any chat. Sample data."
  - file: ../../../assets/screenshots/caelora/11-calls.png
    alt: "Calls page listing booked calls and free slots"
    caption: "Booked calls and the owner's free time slots. Sample data."
  - file: ../../../assets/screenshots/caelora/12-follow-ups.png
    alt: "Follow-ups page with a list of scheduled messages"
    caption: "Scheduled follow-ups the owner can edit or cancel. Sample data."
  - file: ../../../assets/screenshots/caelora/13-ai-agents.png
    alt: "AI Agents page with three agent cards"
    caption: "Sales, support and follow-up agents, each with editable instructions. Sample data."
  - file: ../../../assets/screenshots/caelora/14-analytics.png
    alt: "Analytics page with charts"
    caption: "Analytics for messages, funnel and bookings (sample data). Sample data."
  - file: ../../../assets/screenshots/caelora/15-settings-business.png
    alt: "Settings page, Business tab"
    caption: "Settings: describe the business, its hours and the assistant's name and tone. Sample data."
  - file: ../../../assets/screenshots/caelora/16-settings-knowledge.png
    alt: "Settings page, Knowledge base tab"
    caption: "Settings: the knowledge base the AI answers from, such as prices and FAQs. Sample data."
  - file: ../../../assets/screenshots/caelora/17-settings-ai-provider.png
    alt: "Settings page, AI provider tab with a masked API key field"
    caption: "Settings: choose an AI provider and paste your own key. The key is masked. Sample data."
  - file: ../../../assets/screenshots/caelora/18-settings-channels.png
    alt: "Settings page, Channels tab with webhook addresses and connection cards"
    caption: "Settings: WhatsApp, Instagram and website chat. Secret parts of the webhook address are hidden. Sample data."
  - file: ../../../assets/screenshots/caelora/19-settings-booking.png
    alt: "Settings page, Booking tab"
    caption: "Settings: working hours, call length and notice for booking calls. Sample data."
  - file: ../../../assets/screenshots/caelora/20-settings-automation.png
    alt: "Settings page, Automation tab"
    caption: "Settings: auto-reply, follow-up limits and quiet hours. Sample data."
  - file: ../../../assets/screenshots/caelora/21-settings-lead-finder.png
    alt: "Settings page, Lead Finder tab with the built-in finder selected"
    caption: "Settings: pick the lead source. The built-in finder needs only Chrome or Edge. Sample data."
  - file: ../../../assets/screenshots/caelora/22-dashboard-dark.png
    alt: "Dashboard in dark colours"
    caption: "The dashboard in the dark theme. Sample data."
  - file: ../../../assets/screenshots/caelora/23-leads-dark.png
    alt: "Leads table in dark colours"
    caption: "The leads list in the dark theme. Sample data."
  - file: ../../../assets/screenshots/caelora/24-mobile-website.png
    alt: "Phone-width view of the website home page"
    caption: "The website on a phone. Sample data."
  - file: ../../../assets/screenshots/caelora/25-mobile-dashboard.png
    alt: "Phone-width view of the dashboard"
    caption: "The dashboard on a phone. Sample data."
  - file: ../../../assets/screenshots/caelora/26-mobile-leads.png
    alt: "Phone-width view of the leads list"
    caption: "The leads list on a phone. Sample data."
  - file: ../../../assets/screenshots/caelora/27-mobile-inbox.png
    alt: "Phone-width view of the inbox"
    caption: "The inbox on a phone. Sample data."
  - file: ../../../assets/screenshots/caelora/28-mobile-lead-finder.png
    alt: "Phone-width view of the Lead Finder form"
    caption: "Lead Finder on a phone. Sample data."
problem: |
  When you sell a service to local businesses, most of the work is not selling. You search maps by hand for businesses that might need you. You answer the same questions about price again and again. You forget to follow up. Tools that do this exist, but they usually mean a monthly fee, an account on someone else's server and your customer data stored in their cloud.

  I wanted one tool that does the repetitive parts and keeps everything on my own computer.
audience: "Freelancers and small agencies that sell to local businesses: web designers, marketing and ads specialists, photographers, consultants. It is built for one person using one laptop, not for a team."
features:
  - "Lead Finder with its own built-in Google Maps reader, plus Google Places and Apify options"
  - "AI fit score from 0 to 100 and one line of reasoning for every lead"
  - "Leads are saved as \"to verify\". Nothing is sent to scraped leads automatically"
  - "CRM with leads, a pipeline board, an inbox, calls and follow-ups"
  - "AI sales assistant that answers only from your own prices, packages and FAQs, and hands over to you when it should"
  - "Call booking into real free slots from your working hours"
  - "Website chat widget, WhatsApp and Instagram channels (optional, need your own Meta developer setup)"
  - "Test Console: chat as a pretend customer and see what the AI decided before a real person talks to it"
  - "Works with OpenAI, Anthropic, Gemini, OpenRouter, Groq, DeepSeek, Mistral, Ollama, LM Studio or any OpenAI-compatible address. Your key stays on your computer, shown masked"
  - "Light and dark themes. The dashboard is reachable only from the same computer"
howBuilt: |
  Stack. Plain Node.js 22 with no npm packages, SQLite from Node's own library, and a front end written in vanilla JavaScript modules. There is no build step. Starting it means double-clicking one file.

  Architecture in plain language. One "engine" holds the logic: the CRM, the AI conversation rules, booking and the AI provider calls. A small local web server adds storage, the channels and the lead finder. The website and the dashboard are two pages served by that same server. Everything is stored in a single database file in one folder.

  Local only. An earlier version of Caelora was a hosted service with accounts and plans. I removed all of that. No logins, no user database, no cloud. The trade-off is that it only runs while my laptop is on.

  The dashboard never leaves the laptop. The server listens on the local address only. If I open a public tunnel so Meta can reach my webhooks, the server answers only the webhook and chat-widget paths through it, not the dashboard.

  Leads are "to verify". Scraped contacts did not ask to hear from me, and cold messaging has legal and platform rules. So Caelora finds and scores, and I decide who to contact.

  My own lead finder. The first version relied on a separate scraper program in Docker. I replaced it with my own small browser driver that starts the Chrome or Edge already on the computer and reads Google Maps pages. The trade-off is that I depend on the layout of Google's pages, and Google's terms restrict automated reading of Maps. For heavy use, the official Google Places API and Apify are available as options.

  Bring your own AI key. I do not pay for or resell AI usage. The owner pays their provider directly.

  No dependencies. Nothing to install or keep updated except Node itself.

  I built Caelora with help from Claude, an AI assistant, and checked each piece by running it.
learned: |
  Removing features such as accounts and plans made the product simpler and the code much smaller.

  Defaults matter more than warnings. Making scraped leads "to verify" by default was safer than asking users to be careful.

  Testing against a local fake of a website proves your own code works, but it cannot prove the real website has not changed. I wrote a fake Maps server to test the finder and I say so in the documentation.

  Small, plain tools are easy to run. Zero dependencies meant fewer things to break on a new laptop.

  [ADD] This is a draft written from the project's decisions. Replace it with your own words.
currentStatus: |
  Caelora is a working prototype. I have run the whole flow with sample data and a simulated AI: finding leads, scoring them, chatting, booking a call. It has 33 automated checks for pages, security and local storage, and a separate test for the lead finder against a fake Maps page.

  Not yet verified: the built-in finder against the live Google Maps site, and the WhatsApp and Instagram channels with a real Meta account.

  Next: run the finder on real searches and fix whatever Google's current pages need. Connect a real WhatsApp number through a tunnel and test the full chat. Record a new demo with a real AI key.
disclaimer: "Caelora helps find and contact businesses. You are responsible for following the rules of WhatsApp, Instagram and Google, and the spam and data-protection laws in your country. Scraped data can be wrong or out of date. Nothing here is legal advice."
credits:
  - name: "Inter (font)"
    licence: "SIL Open Font License 1.1"
    note: "Loaded by the browser from Google Fonts in the product. Not bundled."
  - name: "Marcellus (font)"
    licence: "SIL Open Font License 1.1"
    note: "Loaded by the browser from Google Fonts in the product. Not bundled."
  - name: "Node.js"
    licence: "MIT"
    note: "Runtime installed separately by the user."
  - name: "[ADD] Open-source starting point, if any"
    licence: "[ADD] its licence"
    note: "[ADD] Caelora began from an open-source project. Add its name and keep its licence notice."
---
