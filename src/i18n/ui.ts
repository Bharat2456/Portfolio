// Words used by buttons, menus and labels.
// To add Marathi or Hindi later: copy the "en" block, rename it "mr" or "hi", translate the values.
const en = {
  navHome: 'Home', navProjects: 'Projects', navAbout: 'About', navCerts: 'Certifications', navCommunity: 'Community',
  certsTitle: 'Certifications', certsIntro: 'The courses, programs and competitions behind what I know, in the order I received them.',
  certsPeriod: 'Period', certsDetails: 'Details', certsSee: 'See all certifications', certsAbout: 'Every course, program and competition I have a certificate for, with what each one was and what I took from it.', certsCount: 'certifications', menu: 'Menu', skip: 'Skip to content',
  pause: 'Pause motion', play: 'Play motion', themeToLight: 'Switch to light theme', themeToDark: 'Switch to dark theme',
  freelance: 'Talk to me', aiHead: 'AI & design tools', revealEmail: 'Reveal email', howIWork: 'How I work', quoteFoot: 'Let\'s build something useful together.', available: 'Open to work from anywhere', selected: 'Selected projects', viewAll: 'View all projects', eduSkills: 'Education & skills', education: 'Education', skillsHead: 'Skills', process: 'Work process', workTogether: 'Let\'s work together', workText: 'I am open to new projects and collaborations. Tell me what you want to build.', statProjects: 'Working projects', hello: 'Hello, I\'m', locationLabel: 'Based in', talk: 'Talk to me',
  projectsTitle: 'Projects', projectsIntro: 'My working projects. Each one is an engine that runs on localhost.',
  status: 'Status', tech: 'Tech', all: 'All',
  live: 'Live', beta: 'In beta', soon: 'Coming soon', localhost: 'Working on localhost',
  problem: 'The problem', audience: 'Who it is for', demo: 'Demo video', gallery: 'Screenshots',
  features: 'Key features', how: 'How I built it', learned: 'What I learned', pointsHead: 'Points to be noted:',
  demoNoteSelf: 'This video plays from this site. It has no sound; the captions are in the video.', credits: 'Credits',
  tour: 'Product tour', whyExists: 'Why it exists', whatYouSee: 'What you see', screenN: 'Screen', decisionsHead: 'Decisions and trade-offs',
  playDemo: 'Play demo video', demoNote: 'Loads from YouTube only after you click.',
  demoMissing: 'Demo video coming soon.',
  enlarge: 'Enlarge screenshot', close: 'Close', prev: 'Previous', next: 'Next',
  aboutTitle: 'About', story: 'My story', skills: 'Skills', style: 'How I work',
  communityTitle: 'Community', inside: 'What you get', startedBy: 'Started by', whoFor: 'Who it is for', rules: 'Rules', join: 'Join',
  comingSoon: 'coming soon',
  contactTitle: 'Talk to me', contactIntro: 'Send me a message with the form, or reach me directly.',
  reply: 'Expected reply time:', email: 'Email', linkedin: 'LinkedIn', github: 'GitHub',
  name: 'Name', message: 'Message', send: 'Send message',
  joinTitle: 'Join BuildAegis', joinText: 'My community for builders and learners. Get early updates on my projects, career information and AI news, and meet people who build.',
  joinBtn: 'Join on WhatsApp', aboutCommunity: 'About the community', ambassadorHead: 'Campus ambassador roles',
  consentContact: 'I agree that my name, email and message are used to reply to me, as described in the',
  privacyLink: 'privacy page',
  sending: 'Sending', sentContact: 'Message sent. Thank you.',
  failed: 'That did not send. Check your connection and try again.',
  notConnected: 'This form is not connected yet, so nothing was sent.',
  privacy: 'Privacy', terms: 'Terms', disclaimer: 'Disclaimer', updated: 'Last updated:',
  notFound: 'Page not found', notFoundText: 'That page does not exist or has moved.', home: 'Go to the home page',
  financeNote: 'For education only. This is not investment advice, and no returns or profits are promised or implied. Simulated and paper-trading results are not real results. I am not a SEBI-registered investment adviser or research analyst.',
  screenshotNote: 'This site shows videos and screenshots only. It does not contain the product or its source code.',
};

export const ui = { en };
export type Lang = keyof typeof ui;
export const defaultLang: Lang = 'en';
export const useUI = (lang: Lang = defaultLang) => ui[lang];
