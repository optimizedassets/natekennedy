import oaLogo from '../assets/oa-2b-lockup-light.png';
import biLogo from '../assets/bi-lockup-cyan-tile-ink.png';
import rightAboutNow from '../assets/featured/right-about-now.jpg';
import droppingBombs from '../assets/featured/dropping-bombs.jpg';
import caseyAdams from '../assets/featured/casey-adams-show.jpg';
import saveToZero from '../assets/featured/save-to-zero.jpg';

// One handle across every network.
export const handle = 'natekennedymd';

export const socials = {
  x: `https://x.com/${handle}`,
  youtube: `https://www.youtube.com/@${handle}`,
  linkedin: `https://www.linkedin.com/in/${handle}/`,
  instagram: `https://www.instagram.com/${handle}/`,
  facebook: `https://www.facebook.com/${handle}`,
  tiktok: `https://www.tiktok.com/@${handle}`,
};

export const uncommonAdviceUrl = 'https://www.uncommonadvice.co/';

// Links to other sites open in a new tab.
export const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export const companies = [
  {
    name: 'Optimized Assets',
    url: 'https://www.optimizedassets.com/',
    logo: oaLogo,
    logoHeight: 52,
    desc: 'Hire an AI-Native Fractional Growth CMO that brings senior growth leadership and the campaigns to make it work.',
  },
  {
    name: 'Better Inbound',
    url: 'https://betterinbound.ai/',
    logo: biLogo,
    logoHeight: 40,
    desc: 'The Agentic Customer Acquisition platform for service companies that want to book better appointments.',
  },
];

export const book = {
  title: 'All Gas. No Brakes.',
  blurb: '11 lessons I learned rebuilding my life and business after bankruptcy.',
  url: 'https://www.amazon.com/All-Gas-No-Brakes-Millionaire/dp/B09QJZGFZ3/',
};

// Podcasts Nate has been a guest on (homepage "Featured on" section).
export const guestAppearances = [
  {
    show: 'Right About Now',
    title: 'Funnels, Email Lists and Owning Your Audience',
    url: 'https://www.ryanisright.com/nate-kennedy-ceo-builder-funnels-master-ads-king-conversions-doctor-marketing/',
    cover: rightAboutNow,
  },
  {
    show: 'The Real Brad Lea Podcast',
    title: 'Audience Ownership Is Your Moat',
    url: 'https://podcasts.apple.com/gb/podcast/nate-kennedy-the-marketing-doctor-episode-475-with/id1260808808?i=1000561570483',
    cover: droppingBombs,
  },
  {
    show: 'The Casey Adams Show',
    title: 'Becoming The Fractional CMO',
    url: 'https://podcasts.apple.com/us/podcast/nate-kennedy-building-and-selling-seven-different/id1328795944?i=1000569692518',
    cover: caseyAdams,
  },
  {
    show: 'Save to Zero',
    title: 'Implementing AI For Business Owners',
    url: 'https://podcasts.apple.com/gb/podcast/implementing-ai-with-nate-kennedy/id1895024430?i=1000802446771',
    cover: saveToZero,
  },
];
