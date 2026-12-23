// ─────────────────────────────────────────────────────────────
//  EDIT ME: all text on the site comes from this file.
// ─────────────────────────────────────────────────────────────

import heroPhoto from './hero-bg.jpg';
import portraitPhoto from './me.webp';

export type Project = {
  title: string;
  subtitle: string;
  text: string;
  image: string; // a file in public/work/
  specs: { label: string; value: string }[]; // three short facts
  url: string;
};

export const content = {
  name: 'Jaseem',
  fullName: 'Jaseem T K',
  role: 'Software Engineer',
  location: 'Kerala, India',
  timezone: 'Asia/Kolkata', // for the clock
  email: 'mhdjaseemtk@gmail.com',
  resume: 'resume.pdf', // public/resume.pdf

  // ── First screen ──
  heroPhoto,
  heroStatus: 'Available for projects',
  heroTitle: ['Clean code,', 'for products people love.'], // the second line is set in italics
  heroText:
    "I'm Jaseem, a software engineer in Kerala, India. I design, build and ship fast, reliable web apps with React, Next.js, Node and MongoDB.",
  heroBuild: ['ERP systems', 'CRM platforms', 'online stores', 'web apps'], // "I build ..."

  // ── Work ──
  workBlurb: 'Business systems and products I have designed, built and shipped end to end.',
  mainWorks: {
    erp: { title: 'ERP system', text: 'Inventory, purchasing, finance and HR in one system.' },
    crm: { title: 'CRM platform', text: 'Leads, pipelines and customer history in one place.' },
    shop: { title: 'E-commerce platform', text: 'Storefront and admin panel for B2B and B2C.' },
  },
  projects: [
    {
      title: 'Healix',
      subtitle: 'Healthcare SaaS',
      text: 'A healthcare SaaS product built as microservices.',
      image: 'work/healix.webp',
      specs: [{ label: 'Field', value: 'Healthcare' }, { label: 'Type', value: 'SaaS' }, { label: 'Built with', value: 'Microservices' }],
      url: 'https://github.com/mhdjaseemtk/healix',
    },
    {
      title: 'DGdoctor',
      subtitle: 'Psychology consultation',
      text: 'A psychology consultation platform built with Next.js.',
      image: 'work/dgdoctor.webp',
      specs: [{ label: 'Field', value: 'Psychology' }, { label: 'Type', value: 'Consultation' }, { label: 'Built with', value: 'Next.js' }],
      url: 'https://psydraft-frontend.vercel.app',
    },
    {
      title: 'Genpix',
      subtitle: 'AI image generation',
      text: 'An AI image generation app built with Next.js.',
      image: 'work/genpix.webp',
      specs: [{ label: 'Field', value: 'AI' }, { label: 'Type', value: 'Image tool' }, { label: 'Built with', value: 'Next.js' }],
      url: 'https://gen-pix-gamma.vercel.app/',
    },
  ] as Project[],

  // ── About ──
  intro:
    'I build robust, scalable software that solves complex problems and delivers exceptional user experiences, from database design to deployment.',
  stats: [
    { value: '1+', label: 'Years of experience' },
    { value: '6+', label: 'Successful projects' },
    { value: '2+', label: 'Total clients' },
    { value: '+72%', label: 'Client revenue' },
  ],
  stack: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Vercel'],

  // ── Services ──
  services: [
    { title: 'Frontend development', text: 'Responsive, performant and accessible interfaces with React and Next.js.' },
    { title: 'Backend architecture', text: 'Robust APIs, well-modelled databases and secure server-side operations.' },
    { title: 'Business systems', text: 'ERP, CRM and e-commerce platforms, from database design to deployment.' },
    { title: 'System optimisation', text: 'Faster, more scalable applications with code that stays maintainable.' },
  ],

  // ── Design ──
  // Put files in public/logos/ and list them here.
  designBlurb: 'Brand marks and interfaces I have designed, from first sketch to final pixel.',
  logos: [{ title: 'Jaseem T K', text: 'Personal mark', image: 'logos/jaseem-mark.png' }],

  // ── Contact ──
  portrait: portraitPhoto, // cut-out with a transparent background
  contactTitle: ['Have a project', 'in mind?'],
  contactText: 'Tell me what you want to build. I reply within a day.',

  socials: [
    { label: 'GitHub', url: 'https://github.com/mhdjaseemtk' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jaseemtk/' },
    { label: 'Instagram', url: 'https://www.instagram.com/mhdjaseemtk/' },
    { label: 'Dribbble', url: 'https://dribbble.com/mhdjaseemtk' },
    { label: 'X', url: 'https://x.com/mhdjaseemtk' },
  ],
};
