---
title: Caelora
summary: An AI lead finder and sales assistant that runs on your own laptop. It finds local businesses that could become customers, scores the fit, answers messages, books calls and follows up. No accounts and no cloud database.
status: prototype
tech:
- Node.js 22
- SQLite
- Vanilla JavaScript
- Chrome DevTools Protocol
- Bring-your-own AI key
- WhatsApp and Instagram (optional)
featured: true
order: 1
thumbnail: ../../../assets/screenshots/caelora/thumbnail.png
thumbnailAlt: 'Caelora: Find customers. Let AI handle the replies. A dashboard window on a cream background'
youtubeId: ''
demoVideo: /projects/caelora/demo.mp4
demoPoster: ../../../assets/screenshots/caelora/poster.png
ogImage: ../../../assets/screenshots/caelora/og.png
financeRelated: false
sampleNotice: All businesses, people, phone numbers and messages in the screenshots and video are fictional sample data. AI replies and Google Maps results in the demo are simulated.
problem: 'When you sell a service to local businesses, most of the work is not selling. You search maps by hand, answer the same price questions again and again, and forget to follow up. Existing tools mean monthly fees and your customer data on someone else''s server.


  The idea: one tool that does the repetitive parts (finding, first replies, follow-ups, booking) and keeps everything on my own computer. I stay in charge of who gets contacted.

  '
audience: 'Freelancers and small agencies that sell to local businesses: web designers, marketing and ads specialists, photographers, consultants. It is built for one person on one laptop, not for a team.'
features:
- Lead Finder with its own built-in Google Maps reader, plus Google Places and Apify options
- AI fit score from 0 to 100 and one line of reasoning for every lead
- Leads are saved as "to verify". Nothing is sent to scraped leads automatically
- CRM with leads, a pipeline board, an inbox, calls and follow-ups
- AI sales assistant that answers only from your own prices, packages and FAQs, and hands over to you when it should
- Call booking into real free slots from your working hours
- Website chat widget, WhatsApp and Instagram channels (optional, need your own Meta developer setup)
- 'Test Console: chat as a pretend customer and see what the AI decided before a real person talks to it'
- Works with OpenAI, Anthropic, Gemini, OpenRouter, Groq, DeepSeek, Mistral, Ollama, LM Studio or any OpenAI-compatible address. Your key stays on your computer, shown masked
- Light and dark themes. The dashboard is reachable only from the same computer
howBuilt: 'Plain Node.js 22 with no npm packages, SQLite from Node''s own library, and a front end in vanilla JavaScript modules. There is no build step, and starting it means double-clicking one file.


  I built Caelora with help from Claude, an AI assistant, and checked each piece by running it.

  '
learned: 'Removing features such as accounts and plans made the product simpler and the code much smaller.


  Defaults matter more than warnings. Making scraped leads "to verify" by default was safer than asking users to be careful.


  Testing against a local fake of a website proves your own code works, but it cannot prove the real website has not changed. I wrote a fake Maps server to test the finder and I say so in the documentation.


  Small, plain tools are easy to run. Zero dependencies meant fewer things to break on a new laptop.


  [ADD] This is a draft written from the project''s decisions. Replace it with your own words.

  '
currentStatus: 'Caelora is a working prototype. I have run the whole flow with sample data and a simulated AI: finding leads, scoring them, chatting, booking a call. It has 33 automated checks for pages, security and local storage, and a separate test for the lead finder against a fake Maps page.


  Not yet verified: the built-in finder against the live Google Maps site, and the WhatsApp and Instagram channels with a real Meta account.

  '
disclaimer: Caelora helps find and contact businesses. Whoever uses it must follow the rules of WhatsApp, Instagram and Google, and the spam and data-protection laws of their country. Scraped data can be wrong or out of date. Nothing here is legal advice.
credits:
- name: Inter and Marcellus (fonts)
  licence: SIL Open Font License 1.1
  note: Loaded by the browser from Google Fonts in the product. Not bundled.
- name: Node.js
  licence: MIT
  note: Installed separately by the user.
meta:
- label: Role
  value: Solo creator
- label: Year
  value: '2026'
- label: Status
  value: Prototype
- label: Runs on
  value: Windows, macOS, Linux
- label: Stack
  value: Node.js, SQLite, Vanilla JS
stats:
- value: '3'
  label: 'lead sources: built-in, Google Places, Apify'
- value: '10'
  label: AI provider options, including local models
- value: '0'
  label: npm dependencies
- value: '0'
  label: accounts or cloud databases
architecture:
- name: Website and dashboard
  note: Two pages in the browser
- name: Local server
  note: 127.0.0.1 only
- name: Engine
  note: CRM, AI rules, booking
- name: One database file
  note: On your computer
architectureNote: The engine also talks to the AI provider you choose, with your own key, and to the optional channels (WhatsApp, Instagram, website chat) and lead sources.
decisions:
- title: Local only
  text: 'An earlier version was a hosted service with accounts and plans. I removed all of it. The trade-off: it only runs while the laptop is on.'
- title: The dashboard never leaves the laptop
  text: The server listens on the local address only. If a tunnel is opened so Meta can reach the webhooks, only the webhook and chat-widget paths answer through it.
- title: Leads start as "to verify"
  text: Scraped contacts did not ask to hear from me, and cold messaging has legal and platform rules. Caelora finds and scores. I decide who to contact.
- title: My own lead finder
  text: 'I replaced a separate scraper program with my own small browser driver that starts the Chrome or Edge already installed and reads Google Maps pages. The trade-off: it depends on Google''s page layout, and Google''s terms restrict automated reading. Official Google Places and Apify are there for heavier use.'
- title: Bring your own AI key
  text: I do not pay for or resell AI usage. The owner pays their provider directly, and the key stays on their computer, shown masked.
- title: No dependencies
  text: Nothing to install or keep updated except Node itself, so it is easy to move to a new laptop.
nextSteps:
- Run the finder on real searches and fix whatever Google's current pages need.
- Connect a real WhatsApp number through a tunnel and test the full chat.
- Record a new demo with a real AI key.
demoNote: Recorded with sample data. The AI replies and the Google Maps results in this video are simulated so it could be recorded offline. With your own keys, real businesses and real AI replies appear.
tour:
- name: Discover
  title: Find customers who actually fit
  lead: The Lead Finder, the leads CRM and the pipeline turn a Google Maps search into a short list I can trust.
  screens:
  - file: ../../../assets/screenshots/caelora/05-lead-finder.png
    alt: Lead Finder form with business type, place, ideal customer and filters, and a finished search on the right
    caption: 'Lead Finder: choose a business type and place, set filters and let the AI score the fit. Sample data.'
    title: Lead Finder
    why: Looking for local businesses by hand takes hours, and most of the results are not worth contacting.
    what: 'I type a kind of business and a place, then set filters: no website, has a phone, minimum rating and reviews. I describe my ideal customer once and the AI scores every result. A panel on the right lists my past searches.'
    chips:
    - Built-in finder
    - Google Places or Apify
    - AI fit check
  - file: ../../../assets/screenshots/caelora/06-leads.png
    alt: Table of leads with names, contact details, stages and fit scores
    caption: The Leads list with fit scores, stages and sources (sample data). Sample data.
    title: Leads
    why: Search results are only useful if I can sort and review them quickly.
    what: Every lead shows its source, stage and a fit score. I can search, filter by stage or source, import or export a list, and add a lead by hand.
    chips:
    - Fit score
    - Import / export
    - Filters
  - file: ../../../assets/screenshots/caelora/07-lead-detail.png
    alt: Side panel for a lead from the Lead Finder with a verify banner and a fit score of 66 out of 100
    caption: 'A lead from the finder: a verify warning, the AI''s fit score and reason, and the contact and consent fields. Sample data.'
    title: Lead detail
    why: Scraped data can be wrong. I wanted the app to say so and make me check before I contact anyone.
    what: A banner tells me the lead came from the finder and must be verified. Below it the AI gives the fit score with one line of reasoning. I can edit contact details, add notes and tags, and record whether the person agreed to be contacted.
    chips:
    - To verify
    - Fit reason
    - Consent field
  - file: ../../../assets/screenshots/caelora/08-pipeline.png
    alt: Board with columns of lead cards by stage
    caption: The Pipeline board groups leads by stage, from to-verify to won. Sample data.
    title: Pipeline
    why: I need to see where every lead stands without opening each one.
    what: Leads sit in columns from To verify to Call booked. I drag a card to move a lead to the next stage.
    chips:
    - Board view
    - Drag and drop
- name: Connect
  title: Answer, qualify and book
  lead: The AI replies from my own prices and FAQs, and I stay in control of every conversation.
  screens:
  - file: ../../../assets/screenshots/caelora/09-test-console.png
    alt: Chat where the AI answers a price question and books a call, with a lead card at the right
    caption: 'The Test Console: a pretend customer asks the price, then books a call. The panel shows what the AI did. Sample data.'
    title: Test Console
    why: I do not want to find out how the AI behaves from a real customer.
    what: I chat as a pretend customer. The AI answers the price question, offers free slots and books the call. A panel shows what it did step by step, and a lead card updates beside it.
    chips:
    - Safe sandbox
    - Step-by-step trace
    - Books calls
  - file: ../../../assets/screenshots/caelora/10-inbox.png
    alt: Inbox with a chat list on the left and an open conversation on the right
    caption: The Inbox lists every conversation and lets the owner take over any chat. Sample data.
    title: Inbox
    why: Customers write on different channels. I need one place to read them and to step in.
    what: All conversations sit in one list with filters for unread, needs-you and support. I can read the whole chat, see which messages the AI sent, and take over with one button. A note warns me when WhatsApp's 24-hour reply window has passed.
    chips:
    - Take over
    - WhatsApp window notice
    - One list
  - file: ../../../assets/screenshots/caelora/11-calls.png
    alt: Calls page listing booked calls and free slots
    caption: Booked calls and the owner's free time slots. Sample data.
    title: Calls
    why: A booked call should not need a calendar tool or a back-and-forth.
    what: Booked calls are listed by day, next to my free time slots. The AI only offers slots from this list.
    chips:
    - Free slots
    - Booked by AI
  - file: ../../../assets/screenshots/caelora/12-follow-ups.png
    alt: Follow-ups page with a list of scheduled messages
    caption: Scheduled follow-ups the owner can edit or cancel. Sample data.
    title: Follow-ups
    why: Good leads go quiet, and I forget to follow up.
    what: Scheduled nudges appear here with the lead, the due time and whether the chat window is open. I can send the due ones now or skip any of them. Follow-ups respect quiet hours.
    chips:
    - Up to 3 per lead
    - Quiet hours
    - Skip
  - file: ../../../assets/screenshots/caelora/13-ai-agents.png
    alt: AI Agents page with three agent cards
    caption: Sales, support and follow-up agents, each with editable instructions. Sample data.
    title: AI Agents
    why: One assistant should not behave the same way for a price question and a complaint.
    what: 'I name the assistant, choose its tone and main goal and add my own rules. Three agents share that personality: sales and booking, support, and follow-up. Each has a switch and extra instructions.'
    chips:
    - Sales
    - Support
    - Follow-up
- name: Control
  title: Set it up once, in plain language
  lead: Settings are written for a non-technical owner. Everything stays on the computer.
  screens:
  - file: ../../../assets/screenshots/caelora/15-settings-business.png
    alt: Settings page, Business tab
    caption: 'Settings: describe the business, its hours and the assistant''s name and tone. Sample data.'
    title: Business
    why: The AI can only represent my business if it knows it.
    what: I enter my business name, what I do, location, opening hours, time zone, currency, phone country code and reply language.
    chips:
    - Business profile
  - file: ../../../assets/screenshots/caelora/16-settings-knowledge.png
    alt: Settings page, Knowledge base tab
    caption: 'Settings: the knowledge base the AI answers from, such as prices and FAQs. Sample data.'
    title: Knowledge base
    why: Wrong answers cost trust. The AI should answer only from facts I gave it.
    what: I add prices, services and FAQs by typing, uploading a file or importing a web page. If something is not here, the AI says it will check with me instead of guessing.
    chips:
    - Prices and FAQs
    - Import web page
    - No guessing
  - file: ../../../assets/screenshots/caelora/17-settings-ai-provider.png
    alt: Settings page, AI provider tab with a masked API key field
    caption: 'Settings: choose an AI provider and paste your own key. The key is masked. Sample data.'
    title: AI provider
    why: I do not want to pay for, or depend on, one AI company.
    what: I pick a provider and paste my own key. The key is stored on this computer and shown masked. Several providers work, including local models, and a Test connection button checks the setup.
    chips:
    - Bring your own key
    - Masked key
    - Local models
  - file: ../../../assets/screenshots/caelora/18-settings-channels.png
    alt: Settings page, Channels tab with webhook addresses and connection cards
    caption: 'Settings: WhatsApp, Instagram and website chat. Secret parts of the webhook address are hidden. Sample data.'
    title: Channels
    why: Customers should be able to reach the assistant where they already are.
    what: WhatsApp, Instagram and a website chat widget each have their own card. Webhook addresses and verify tokens are generated for me. Only these channel addresses can be reached from outside; the dashboard cannot.
    chips:
    - WhatsApp
    - Instagram
    - Website chat
  - file: ../../../assets/screenshots/caelora/19-settings-booking.png
    alt: Settings page, Booking tab
    caption: 'Settings: working hours, call length and notice for booking calls. Sample data.'
    title: Booking
    why: The AI must not promise times I cannot keep.
    what: I set working days and hours, call length, a break between calls, how far ahead people can book and the minimum notice. I can add a meeting link.
    chips:
    - Working hours
    - Notice
    - Meeting link
  - file: ../../../assets/screenshots/caelora/20-settings-automation.png
    alt: Settings page, Automation tab
    caption: 'Settings: auto-reply, follow-up limits and quiet hours. Sample data.'
    title: Automation
    why: Automation needs limits, or it becomes spam.
    what: I can switch auto-reply off, set how many follow-ups to send and how many days apart, choose quiet hours, and cap AI replies per customer per hour. A word list hands the chat to me when a customer asks for a human.
    chips:
    - Safety limit
    - Quiet hours
    - Hand-over words
  - file: ../../../assets/screenshots/caelora/21-settings-lead-finder.png
    alt: Settings page, Lead Finder tab with the built-in finder selected
    caption: 'Settings: pick the lead source. The built-in finder needs only Chrome or Edge. Sample data.'
    title: Lead source
    why: People differ in budget and comfort with keys.
    what: The default built-in finder is free and needs only Chrome or Edge. Google Places and Apify are optional if I want an official or paid source. I can also turn email and social link lookup on or off.
    chips:
    - Free default
    - Optional paid sources
- name: Overview
  title: See the whole picture
  lead: The dashboard and analytics show what the AI is doing without opening every page.
  screens:
  - file: ../../../assets/screenshots/caelora/04-dashboard.png
    alt: Dashboard with a getting-started checklist, six number cards and a message chart
    caption: The dashboard shows leads, replies, booked calls and a 14-day message chart (sample data). Sample data.
    title: Dashboard
    why: I want to know at a glance what needs me today.
    what: A getting-started checklist leads a new user through setup. Number cards show total leads, replies, hot leads, booked calls, AI replies and people who need me. A 14-day chart shows messages from customers, the AI and me.
    chips:
    - Checklist
    - Needs you
    - 14-day chart
  - file: ../../../assets/screenshots/caelora/14-analytics.png
    alt: Analytics page with charts
    caption: Analytics for messages, funnel and bookings (sample data). Sample data.
    title: Analytics
    why: A CRM should show whether the work is paying off.
    what: Charts show messages and new leads per day, the funnel from lead to won, where leads come from and how many sit in each stage.
    chips:
    - Funnel
    - Sources
    - Stages
- name: The front door
  title: A website that opens a private dashboard
  lead: Caelora starts with a short website, then one click opens the dashboard. There is no sign-up because the app only answers on the owner's own computer.
  screens:
  - file: ../../../assets/screenshots/caelora/01-website-home.png
    alt: Caelora website home page with a headline and an Open dashboard button
    caption: The Caelora website home page, with an Open dashboard button. Sample data.
    title: Website home
  - file: ../../../assets/screenshots/caelora/02-website-how-it-works.png
    alt: Website page titled How it works with numbered steps
    caption: The How it works page explains the steps from finding leads to booking calls. Sample data.
    title: How it works
  - file: ../../../assets/screenshots/caelora/03-website-about.png
    alt: Website About page with creator and ownership notes
    caption: The About page states who made Caelora and that it runs only on the owner's laptop. Sample data.
    title: About
- name: Look and feel
  title: Light, dark and on a phone
  lead: Light is the default and dark is one click away. The pages also fit a phone-sized screen.
  screens:
  - file: ../../../assets/screenshots/caelora/22-dashboard-dark.png
    alt: Dashboard in dark colours
    caption: The dashboard in the dark theme. Sample data.
    title: Dark theme
  - file: ../../../assets/screenshots/caelora/23-leads-dark.png
    alt: Leads table in dark colours
    caption: The leads list in the dark theme. Sample data.
    title: Leads in dark
  - file: ../../../assets/screenshots/caelora/24-mobile-website.png
    alt: Phone-width view of the website home page
    caption: The website on a phone. Sample data.
    title: Website on a phone
  - file: ../../../assets/screenshots/caelora/25-mobile-dashboard.png
    alt: Phone-width view of the dashboard
    caption: The dashboard on a phone. Sample data.
    title: Dashboard on a phone
  - file: ../../../assets/screenshots/caelora/26-mobile-leads.png
    alt: Phone-width view of the leads list
    caption: The leads list on a phone. Sample data.
    title: Leads on a phone
  - file: ../../../assets/screenshots/caelora/27-mobile-inbox.png
    alt: Phone-width view of the inbox
    caption: The inbox on a phone. Sample data.
    title: Inbox on a phone
  - file: ../../../assets/screenshots/caelora/28-mobile-lead-finder.png
    alt: Phone-width view of the Lead Finder form
    caption: Lead Finder on a phone. Sample data.
    title: Lead Finder on a phone
tourLead: 'Four steps: discover leads, connect with them, set the rules, and watch the results. Then the front door and the look and feel. Click any screenshot to enlarge it.'
copyright: Created by Bharat Chandrakant Wagh. Caelora is proprietary software. All rights reserved. The Caelora name, logo and design belong to the creator.
---
