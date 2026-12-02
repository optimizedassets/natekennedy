import oaLogo from '../assets/oa-2b-lockup-light.png';
import biLogo from '../assets/bi-lockup-cyan-tile-ink.png';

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

// Social links open in a new tab.
export const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

// TODO: real company URLs (TBD in the design handoff).
export const companies = [
  {
    name: 'Optimized Assets',
    url: '#',
    logo: oaLogo,
    logoHeight: 52,
    desc: 'Hire an AI-Native Fractional Growth CMO that brings senior growth leadership and the campaigns to make it work.',
  },
  {
    name: 'Better Inbound',
    url: '#',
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
