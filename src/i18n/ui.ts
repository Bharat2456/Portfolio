// Words used by buttons, menus and labels.
// To add Marathi or Hindi later: copy the "en" block, rename it "mr" or "hi", translate the values.
const en = {
  navHome: 'Home', navProjects: 'Projects', navAbout: 'About', navCommunity: 'Community',
  navUpdates: 'Build log', navContact: 'Contact', menu: 'Menu', skip: 'Skip to content',
  pause: 'Pause motion', play: 'Play motion', themeToLight: 'Switch to light theme', themeToDark: 'Switch to dark theme',
  freelance: 'Open for freelance', aiHead: 'AI tools', howIWork: 'How I work', quoteFoot: 'Let\'s build something useful together.', available: 'Open to work from anywhere', selected: 'Selected projects', viewAll: 'View all projects', eduSkills: 'Education & skills', education: 'Education', skillsHead: 'Skills', process: 'Work process', workTogether: 'Let\'s work together', workText: 'I am open to new projects and collaborations. Tell me what you want to build.', statProjects: 'Working projects', hello: 'Hello, I\'m', byLabel: 'Open the project', formLink: 'Send me a message', locationLabel: 'Based in',
  seeWork: 'See my work', talk: 'Talk to me',
  whatIDo: 'What I do',
  latest: 'Latest updates', allUpdates: 'Read the build log',
  projectsTitle: 'Projects', projectsIntro: 'My working projects. Each one is an engine that runs on localhost.',
  status: 'Status', tech: 'Tech', all: 'All', showing: 'Projects shown:', noMatch: 'No project matches these filters. Choose "All" to reset.',
  live: 'Live', beta: 'In beta', soon: 'Coming soon', localhost: 'Working on localhost',
  problem: 'The problem', audience: 'Who it is for', demo: 'Demo video', gallery: 'Screenshots',
  features: 'Key features', how: 'How I built it', learned: 'What I learned', pointsHead: 'Points to be noted:',
  demoNoteSelf: 'This video plays from this site. It has no sound; the captions are in the video.', credits: 'Credits', disclaimerHead: 'Disclaimer',
  tour: 'Product tour', whyExists: 'Why it exists', whatYouSee: 'What you see', screenN: 'Screen', decisionsHead: 'Decisions and trade-offs', nextHead: 'What comes next', backToAll: 'Back to all projects',
  playDemo: 'Play demo video', demoNote: 'Loads from YouTube only after you click.',
  demoMissing: '[ADD] Demo video: put the YouTube video ID in this project file.',
  enlarge: 'Enlarge screenshot', close: 'Close', prev: 'Previous', next: 'Next',
  interested: 'Get updates or talk to me', interestedText: 'Want to hear when this changes? Leave your email, or send me a message.',
  aboutTitle: 'About', story: 'My story', skills: 'Skills', style: 'How I work', timeline: 'Timeline',
  communityTitle: 'Community', whatItIs: 'What it is', whoFor: 'Who it is for', rules: 'Rules', join: 'Join',
  comingSoon: 'coming soon',
  contactTitle: 'Talk to me', contactIntro: 'Send a message with the form, or find me on LinkedIn.',
  reply: 'Expected reply time:', linkedin: 'Message me on LinkedIn', github: 'See my code on GitHub', linkedinMissing: 'LinkedIn: [ADD link]',
  updatesTitle: 'Build log', updatesIntro: 'Short notes on what I am building and what I am learning.',
  name: 'Name', email: 'Email', message: 'Message', send: 'Send message', subscribe: 'Get updates',
  signupTitle: 'Get updates', signupText: 'An occasional email when I ship something. Ask to be removed any time.',
  consentContact: 'I agree that my name, email and message are used to reply to me, as described in the',
  consentSignup: 'I agree to get update emails, as described in the', privacyLink: 'privacy page',
  sending: 'Sending', sentContact: 'Message sent. Thank you.', sentSignup: 'You are on the list. Thank you.',
  failed: 'That did not send. Check your connection and try again.',
  notConnected: '[ADD] This form is not connected yet, so nothing was sent.',
  privacy: 'Privacy', terms: 'Terms', disclaimer: 'Disclaimer', updated: 'Last updated:',
  notFound: 'Page not found', notFoundText: 'That page does not exist or has moved.', home: 'Go to the home page',
  financeNote: 'For education only. This is not investment advice, and no returns or profits are promised or implied. Simulated and paper-trading results are not real results. I am not a SEBI-registered investment adviser or research analyst.',
  screenshotNote: 'This site shows videos and screenshots only. It does not contain the product or its source code.',
};

export const ui = { en };
export type Lang = keyof typeof ui;
export const defaultLang: Lang = 'en';
export const useUI = (lang: Lang = defaultLang) => ui[lang];
