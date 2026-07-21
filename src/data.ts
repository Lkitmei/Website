import { PrototypeInfo } from './types';

export const prototypes: PrototypeInfo[] = [
  {
    id: 'sia',
    number: '01',
    title: 'SMU Academy',
    category: 'Education',
    tags: ['Course Enrollment', 'Intake Selector', 'Sponsorship Tier'],
    description: 'Course registration flow with navigation bars, modular course builders, intake lists, and training grant categories.',
    revisedDescription: 'Revised registration widget with intuitive undo state controls, dynamic multi-module supports, real-time grant errors, and a persistent sponsorship info panel.',
    accentColor: 'bg-sia-blue',
    logoText: 'SMU',
    logoColor: '#FFB81C',
    hoverColor: 'hover:border-sia-blue'
  },
  {
    id: 'netflix',
    number: '02',
    title: 'NTUC Online',
    category: 'Union Benefits',
    tags: ['Perks Discovery', 'Saved Vouchers', 'Membership Status'],
    description: 'Logged-in member benefits portal with high-impact hero campaign, horizontal category rows, and perk details.',
    revisedDescription: 'Reordered priority benefits, instant skeleton load shimmers, always-visible progress trackers, consistent voucher grids & info icon card overlay.',
    accentColor: 'bg-netflix-red',
    logoText: 'NTUC',
    logoColor: '#E50914',
    hoverColor: 'hover:border-netflix-red'
  },
  {
    id: 'amazon',
    number: '03',
    title: 'FWD Insurance',
    category: 'Insurance Quotes',
    tags: ['Policy Search', 'Coverage Cards', 'Quote Builder'],
    description: 'Quote builder homepage with policy search, hero coverage carousel, Campaign Offers, and product category grids.',
    revisedDescription: 'Decluttered visual layout, instant pill-shaped policy toggle filters, premium-first highlighted coverage cards, direct Buy Now quotes & progressive coverage sheet.',
    accentColor: 'bg-amazon-orange',
    logoText: 'FWD',
    logoColor: '#FF9900',
    hoverColor: 'hover:border-amazon-orange'
  }
];
