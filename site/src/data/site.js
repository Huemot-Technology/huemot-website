// Shared site configuration — single source of truth for nav, offices, contact.

export const CAREERS_URL = 'https://www.rivvra.com/careers/huemot-technology';

// Backend API base (Render). Frontend contact form posts here.
export const API_BASE = 'https://api.huemot.com';

// Where "Book a Discovery Call" CTAs point.
//
// Set PUBLIC_HUEMOT_CALENDAR_URL and they open the real scheduling page in a
// new tab; leave it unset and they fall back to the Contact form, which is the
// behaviour today. So this is inert until the URL exists — no half-configured
// state that advertises slots nobody can book.
//
// For GitHub Pages the variable must reach the build: add it under
// Settings -> Secrets and variables -> Actions -> Variables, and it is already
// wired into the env: block of .github/workflows/deploy-pages.yml.
//
// Only call-booking CTAs use this. "Request profiles" and "Request the evidence
// pack" deliberately stay on /contact — they need a written brief, not a slot.
const CALENDAR_URL = import.meta.env.PUBLIC_HUEMOT_CALENDAR_URL || '';
export const BOOKING_URL = CALENDAR_URL || '/contact';
export const BOOKING_EXTERNAL = Boolean(CALENDAR_URL);

// Primary header nav.
//
// `mega` is optional: an item carrying it grows a dropdown panel in the header
// (see components/SiteMegaNav.astro). The value names the panel; items without
// it render exactly as before, so the nav list stays the single source of truth
// and nothing about the mega-nav is hard-coded into the header markup.
//
// Careers is deliberately NOT in this list — the header renders it as a
// separate external link beside the Contact button. It is still carried in
// footerLinks below.
export const nav = [
  { label: 'Services', href: '/services', mega: 'services' },
  { label: 'Industries', href: '/industries', mega: 'industries' },
  { label: 'Hire Developers', href: '/hire-developers' },
  { label: 'How We Engage', href: '/engage' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
];

// Footer carries everything in the header plus the routes held out of it.
//
// Listed explicitly rather than spread from `nav`. The header nav is now
// ordered for the redesign (and drops Our Process and Careers), but the footer
// is a sitemap — reshuffling it on every page as a side effect of a nav tweak
// is not wanted, so its order is pinned here and stays independent.
// /insights is deliberately absent — withheld under the reduced launch scope.
export const footerLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Hire Developers', href: '/hire-developers' },
  { label: 'Our Process', href: '/process' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Careers', href: CAREERS_URL, external: true },
  { label: 'Salesforce', href: '/salesforce' },
  { label: 'AI & Automation', href: '/ai-automation' },
  { label: 'How We Engage', href: '/engage' },
  { label: 'Trust & Security', href: '/trust' },
  { label: 'Contact', href: '/contact' },
];

export const contact = {
  email: 'info@huemot.com',
  careersEmail: 'careers@huemot.com',
  phone: '+91 755 313 8975',
};

export const offices = [
  {
    country: 'India (HQ)',
    flag: '🇮🇳',
    city: 'Bhopal, MP',
    address: 'G-02, Anmol Towers, Mandakini, Kolar Road, Bhopal 462042',
    phone: '+91 755 313 8975',
  },
  {
    country: 'USA',
    flag: '🇺🇸',
    city: 'Dover, DE',
    address: '8 The Green, Ste R, Dover, DE 19901',
    phone: '+1 618 389 5331',
  },
  {
    country: 'Canada',
    flag: '🇨🇦',
    city: 'Vancouver, BC',
    address: '600-1285 West Broadway, Vancouver, BC V6H 3X8',
    phone: '+1 618 389 5331',
  },
];


// Per-page SEO (from copy doc). description kept concise for search snippets.
export const seo = {
  home: {
    title: 'Huemot Technology | AI-Led Software Development & Digital Transformation',
    description:
      'IT staffing and project delivery for technology companies: engineers we have already interviewed, in Salesforce, Java, cloud, data and AI, Workday and more. 40+ engineers on client projects today.',
  },
  about: {
    title: 'About Huemot | IT Staffing and Project Delivery in the US, India and Canada',
    description:
      'Huemot finds, interviews and looks after engineers for technology companies, with companies in the US, India and Canada. 40+ engineers on client projects today.',
  },

  services: {
    title: 'IT Services | Product Engineering, Staff Augmentation, Managed Services | Huemot',
    description:
      'Four ways to engage and ten engineering practices. Team augmentation, product engineering, digital transformation, and managed services.',
  },
  salesforce: {
    title: 'Salesforce Developers, Architects and Consultants | Huemot',
    description:
      'Salesforce is about 1 in 3 of our hires: 50 Salesforce hires, 15+ people on client projects today, 18 clients served. Health Cloud, OmniStudio, Agentforce.',
  },
  ai: {
    title: 'AI, ML & Automation Center of Excellence | Huemot',
    description:
      'Gen-AI, machine learning, and automation from requirement analysis to optimization and support. Proven AI implementations across insurance, legal, real estate, and retail.',
  },
  engage: {
    title: 'Engagement Models & ODC | From Conversation to Code in 2 Weeks | Huemot',
    description:
      'Flexible commercial models and a fast, low-risk onboarding path. Dedicated pods, managed projects, and staff augmentation with a branded offshore development center.',
  },
  cases: {
    title: 'Case Studies | Measurable Impact Across Fintech, SaaS, Healthtech | Huemot',
    description:
      'Real outcomes from ShipFlow, LendBridge, AssureIQ, and MediLoop — logistics, lending CRM, AI claims automation, and unified patient engagement.',
  },
  contact: {
    title: 'Contact Huemot | Book a Discovery Call',
    description:
      'Book a 30-minute discovery call. We map your goals to a pod and a plan — and have a team building within two weeks. Offices in India, USA, and Canada.',
  },
};
