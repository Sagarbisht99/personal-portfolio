import JavaScript from '@/components/technologies/JavaScript';
import MongoDB from '@/components/technologies/MongoDB';
import MySQL from '@/components/technologies/MySQL';
import NextJs from '@/components/technologies/NextJs';
import PHP from '@/components/technologies/PHP';
import TailwindCss from '@/components/technologies/TailwindCss';
import TanStackQuery from '@/components/technologies/TanStackQuery';
import TypeScript from '@/components/technologies/TypeScript';
import WordPress from '@/components/technologies/WordPress';

export interface Technology {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  image: string;
  description: string[];
  startDate: string;
  endDate: string;
  website?: string;
  x?: string;
  linkedin?: string;
  github?: string;
  technologies: Technology[];
  isCurrent: boolean;
  isBlur?: boolean;
}

export const experiences: Experience[] = [
  {
    isCurrent: true,
    company: 'Vidya Vridhi',
    position: 'Full Stack Developer',
    location: 'Noida (On-site)',
    image: '/company/vidyavriddhi.png',
    website: 'https://vidyavridhi.com',
    description: [
      'Architected a high-performance CRM infrastructure using Next.js and React Query, focusing on real-time data synchronization and complex state management.',
      'Implemented advanced data-fetching strategies with TanStack Query to handle large-scale MongoDB datasets, ensuring sub-second UI responsiveness.',
      'Developed modular, reusable UI systems designed to support dynamic, data-driven promotional campaign builders.',
      'Optimized frontend performance and Core Web Vitals, establishing the foundation for a scalable, enterprise-grade SaaS platform.',
    ],
    startDate: 'Nov 2025',
    endDate: 'Present',
    technologies: [
      { name: 'Next.js', href: 'https://nextjs.org/', icon: <NextJs /> },
      { name: 'TanStack Query', href: 'https://tanstack.com/query', icon: <TanStackQuery /> },
      { name: 'TypeScript', href: 'https://typescriptlang.org/', icon: <TypeScript /> },
      { name: 'MongoDB', href: 'https://www.mongodb.com/', icon: <MongoDB /> },
      { name: 'Tailwind CSS', href: 'https://tailwindcss.com/', icon: <TailwindCss /> },
    ],
    linkedin: 'https://in.linkedin.com/company/vidya-vriddhi',
  },
  {
    isCurrent: false,
    company: 'CSS Founder',
    position: 'Ex-Full Stack Developer',
    location: 'Remote',
    image: '/company/cssfounder.png',
    website: 'https://cssfounder.com',
    description: [
      'Worked full-time for 2 months, contributing as a Next.js developer on client-facing web products.',
      'Built responsive, performance-focused interfaces using Next.js, TypeScript, and modern component-driven architecture.',
      'Delivered end-to-end features with a focus on clean UI implementation, maintainability, and fast product iteration.',
    ],
    startDate: 'July 2026',
    endDate: 'Sep 2026',
    technologies: [
      { name: 'Next.js', href: 'https://nextjs.org/', icon: <NextJs /> },
      { name: 'TypeScript', href: 'https://typescriptlang.org/', icon: <TypeScript /> },
      { name: 'Tailwind CSS', href: 'https://tailwindcss.com/', icon: <TailwindCss /> },
    ],
  },
  {
    isCurrent: true,
    company: 'Websetu',
    position: 'Founder and CEO',
    location: 'Remote',
    image: '/company/websetu.png',
    website: 'https://websetu.live',
    description: [
      'Founded Websetu as Founder and CEO, building a results-driven web development and digital growth agency that helps businesses across India establish a powerful online presence.',
      'Spearheads the company’s vision, strategy, and end-to-end execution — from client acquisition and project delivery to long-term business growth.',
      'Collaborates closely with the sales team to craft high-converting pitches, align technical solutions with client goals, and transform leads into lasting partnerships.',
      'Leads a talented team in delivering fast, mobile-friendly websites, e-commerce stores, and apps, alongside Google Business Profile optimization and Google Ads campaigns that drive measurable results.',
    ],
    startDate: 'Apr 2024',
    endDate: 'Present',
    technologies: [
      { name: 'WordPress', href: 'https://wordpress.com/', icon: <WordPress /> },
      { name: 'MySQL', href: 'https://www.mysql.com/', icon: <MySQL /> },
      { name: 'PHP', href: 'https://php.php.net/', icon: <PHP /> },
    ],
  } , 
{
    isCurrent: false,
    company: 'ThePrint',
    position: 'Frontend Developer',
    location: 'Delhi (On-site)',
    image: '/company/theprint.png',
    website: 'https://theprint.in',
    description: [
      'Implemented a robust content management system (CMS) for the ThePrint website, enabling easy management of website content.',
      'Integrated a user-friendly dashboard for content editors to update and publish content on the website.',
      'Implemented a feature to track and analyze user engagement metrics, such as page views, click-through rates, and user behavior patterns.',
    ],
    startDate: 'Jan 2024',
    endDate: 'Apr 2024',
    technologies: [
      { name: 'WordPress', href: 'https://wordpress.com/', icon: <WordPress /> },
      { name: 'MySQL', href: 'https://www.mysql.com/', icon: <MySQL /> },
      { name: 'PHP', href: 'https://php.php.net/', icon: <PHP /> },
    ],
    linkedin: 'https://in.linkedin.com/company/theprintmedia',
  } , 
];
