import { governanceChartHref, isGovernanceChartEnabled } from '@/lib/governance-chart';

// One list for the Programs menu and the BBA page guide, in the order the sections appear on the page.
export const BBA_SECTIONS: [label: string, href: string][] = [
  ['Programme Overview', '/bba#about-bba'],
  ['Programme Objectives', '/bba#objectives-outcomes'],
  ['Programme Outcomes', '/bba#programme-outcomes'],
  ['Value Enhancement Programmes', '/bba#veps'],
  ['Course Structure', '/bba#course-structure'],
  ['Semester-wise Curriculum', '/bba#curriculum'],
  ['Skill Development', '/bba#skill-development'],
];

export const navigation = [
  {
    name: 'About',
    title: 'JAIN College, Hubballi',
    description:
      'Meet the people and institutions behind the Jain Group of Institutions.',
    href: '/about',
    groups: [
      {
        name: 'The college',
        links: [
          ['Jain Group of Institutions', '/about#overview-heading'],
          ['Vision and Mission', '/about#vision-mission-heading'],
          ['JAIN College Hubballi Overview', '/about#hubballi-overview-heading'],
        ],
      },
      {
        name: 'Leadership and governance',
        links: [
          ['Chairman’s Message', '/about#chairman-message'],
          ['Director’s Message', '/about#director-message'],
          ...(isGovernanceChartEnabled() ? [['Governance', governanceChartHref]] : []),
          ['Affiliations and Approvals', '/mandatory-disclosure'],
        ],
      },
    ],
  },
  {
    name: 'Programs',
    title: 'Bachelor of Business Administration',
    description:
      'Explore the curriculum, learning outcomes and opportunities beyond the classroom.',
    href: '/bba',
    groups: [
      {
        name: 'About the programme',
        links: BBA_SECTIONS.slice(0, 4),
      },
      {
        name: 'Curriculum and skills',
        links: [
          ...BBA_SECTIONS.slice(4),
          ['Career Opportunities', '/placements'],
        ],
      },
    ],
  },
  {
    name: 'Admissions',
    title: 'BBA Admissions',
    description:
      'Check entry requirements and contact the admissions team about your application.',
    href: '/admissions',
    groups: [
      {
        name: 'Application',
        links: [
          ['Admission Process', '/admissions#timeline-heading'],
          ['Eligibility', '/admissions#eligibility-heading'],
          ['Ask about admissions', '/admissions#enquiry-form'],
        ],
      },
      {
        name: 'Fees and documents',
        links: [
          ['Fee Structure', '/admissions#fees'],
          ['Scholarships', '/admissions#scholarships'],
          ['Refund Policy', '/admissions#refund-policy'],
          ['Brochure and calendar', '/admissions#brochure-calendar'],
        ],
      },
    ],
  },
  {
    name: 'Students Corner',
    title: 'Life at JAIN College',
    description:
      'Explore the campus through its facilities, student activities and events.',
    href: '/campus-life',
    groups: [
      {
        name: 'On campus',
        links: [
          ['Campus Infrastructure', '/campus-life#infrastructure'],
          ['Student Clubs', '/campus-life#clubs-heading'],
          ['Student Support', '/committees'],
        ],
      },
      {
        name: 'Activities',
        links: [
          ['Events and Fests', '/#notices'],
          ['Sports and Activities', '/campus-life#clubs-heading'],
          ['Photo Gallery', '/campus-life#gallery'],
        ],
      },
    ],
  },
  {
    name: 'Placements',
    title: 'Placements and Career Development',
    description:
      'Learn about placement support, internships and industry engagement.',
    href: '/placements',
    groups: [
      {
        name: 'Career support',
        links: [
          ['Placement Cell', '/placements#placement-cell'],
          ['Career Development', '/placements#c2c-heading'],
          ['Internships', '/placements#internships'],
        ],
      },
      {
        name: 'Placement information',
        links: [
          ['Recruiters', '/placements#recruiters-heading'],
          ['Placement Statistics', '/placements#placement-records'],
        ],
      },
    ],
  },
  {
    name: 'Innovation',
    title: 'Innovation and skills',
    description: 'Explore practical learning and skill development.',
    href: '/bba#veps',
    groups: [{
      name: 'Practical learning',
      links: [
        ['Value Enhancement Programmes', '/bba#veps'],
        ['Skill Development', '/bba#skill-development'],
        ['Industry Internships', '/placements#internships'],
      ],
    }],
  },
  {
    name: 'Faculty & Research',
    title: 'Faculty',
    description: 'Explore faculty profiles and qualifications.',
    href: '/faculty',
    groups: [{
      name: 'Faculty',
      links: [
        ['Faculty Directory', '/faculty'],
        ['Faculty Qualifications and CVs', '/faculty#faculty-directory-heading'],
      ],
    }],
  },
  {
    name: 'Academics',
    title: 'Academics',
    description: 'Find faculty, semester information and learning resources.',
    href: '/faculty',
    groups: [
      {
        name: 'Teaching and curriculum',
        links: [
          ['Academic Calendar', '/admissions#brochure-calendar'],
          ['Curriculum and Syllabus', '/bba#curriculum'],
        ],
      },
      {
        name: 'Resources',
        links: [
          ['Library', '/campus-life#infrastructure'],
          ['Learning Resources', '/bba#skill-development'],
        ],
      },
    ],
  },
  {
    name: 'Compliance',
    title: 'Institutional compliance',
    description: 'Official disclosures, committees and student support.',
    href: '/mandatory-disclosure',
    groups: [{
      name: 'Statutory information',
      links: [
        ['AICTE Mandatory Disclosure', '/mandatory-disclosure'],
        ['Official Documents', '/mandatory-disclosure#document-vault'],
        ['Statutory Committees', '/committees'],
        ['Anti-Ragging', '/committees#anti-ragging'],
        ['Online Grievance', '/grievance'],
      ],
    }],
  },
  {
    name: 'Contact',
    title: 'Contact the college',
    description: 'Find contact details and send an enquiry.',
    href: '/contact',
    groups: [{
      name: 'Get in touch',
      links: [
        ['Contact Details', '/contact#contact-details-heading'],
        ['Send an Enquiry', '/contact#contact-enquiry'],
      ],
    }],
  },
] as const;

export const utilityLinks = [
  ['AICTE Mandatory Disclosure', '/mandatory-disclosure'],
  ['Online Grievance', '/grievance'],
  ['Anti-Ragging', '/committees#anti-ragging'],
  ['Contact Us', '/contact'],
] as const;
