'use client';

import { v4 as uuidv4 } from 'uuid';

const defaultHeading = {
  style: 'BottomLine',
  capitalization: 'Capitalize',
  size: 'S',
  icon: 'None',
};

const defaultColors = {
  colorType: 'Basic',
  accent: '#1e293b',
  applyAccent: [],
};

const defaultSpacing = {
  lineHeight: '1.2',
  entrySpacing: '4px',
  marginLR: '0px',
  marginTB: '0px',
};

export const SECTION_TEMPLATES = {

  personalInfo: {
    type: 'personalInfo',
    name: 'Personal Info',

    settings: {
      sectionTitle: 'Personal Info',
      showSectionTitle: false,
      align: 'center',
      showPhoto: false,
      arrangement: 'inline',
      separator: 'icon',
      columnIcon: true,
      iconStyle: 'filled',
    },

    content: {
      fullName: '',
      title: '',
      email: '',
      phoneNumber: '',
      address: '',
      photo: '',
      links: [
        {
          id: uuidv4(),
          label: 'LinkedIn',
          url: '',
        },
        {
          id: uuidv4(),
          label: 'GitHub',
          url: '',
        },
      ],
      details: [
        {
          id: uuidv4(),
          label: 'Nationality',
          value: '',
        },
      ],
    },
  },

  summary: {
    type: 'summary',
    name: 'Summary',

    settings: {
      sectionTitle: 'Professional Summary',
      showSectionTitle: true,
      spacing: { ...defaultSpacing },
      colors: { ...defaultColors },
      heading: { ...defaultHeading },
    },

    content: {
      text: '',
    },
  },

  experience: {
    type: 'experience',
    name: 'Experience',

    settings: {
      sectionTitle: 'Experience',
      showSectionTitle: true,
      titleFirst: true,
      groupPromotions: false,
      spacing: { ...defaultSpacing },
      colors: { ...defaultColors },
      heading: { ...defaultHeading },
    },

    content: [
      {
        id: uuidv4(),
        title: '',
        company: '',
        location: '',
        dates: '',
        description: '',
        hidden: false,
      },
    ],
  },

  education: {
    type: 'education',
    name: 'Education',

    settings: {
      sectionTitle: 'Education',
      showSectionTitle: true,
      degreeFirst: true,
      spacing: { ...defaultSpacing },
      colors: { ...defaultColors },
      heading: { ...defaultHeading },
    },

    content: [
      {
        id: uuidv4(),
        degree: '',
        institution: '',
        location: '',
        date: '',
        gpa: '',
        hidden: false,
      },
    ],
  },

  skills: {
    type: 'skills',
    name: 'Skills',

    settings: {
      sectionTitle: 'Skills',
      showSectionTitle: true,

      displayStyle: 'professional',
      gridColumns: '1',
      compactStyle: 'comma',
      levelStyle: 'none',

      spacing: {
        ...defaultSpacing,
        entrySpacing: '2px',
      },

      colors: { ...defaultColors },
      heading: { ...defaultHeading },
    },

    content: [
      {
        id: uuidv4(),
        name: 'Languages: JavaScript, C++, Python',
        level: 'proficient',
      },
      {
        id: uuidv4(),
        name: 'Backend: Node.js, Express.js, REST APIs',
        level: 'proficient',
      },
    ],
  },

  certifications: {
    type: 'certifications',
    name: 'Certificates',

    settings: {
      sectionTitle: 'Certifications',
      showSectionTitle: true,
      layout: 'Grid',
      gridStyle: 'Grid-1',

      spacing: { ...defaultSpacing },
      colors: { ...defaultColors },
      heading: { ...defaultHeading },
    },

    content: [
      {
        id: uuidv4(),
        name: 'Certificate Name',
        link: '',
        description: '',
        hidden: false,
      },
    ],
  },

  projects: {
    type: 'projects',
    name: 'Projects',

    settings: {
      sectionTitle: 'Projects',
      showSectionTitle: true,
      layout: 'Grid',
      gridStyle: 'Grid-1',

      spacing: {
        ...defaultSpacing,
        entrySpacing: '6px',
      },

      colors: { ...defaultColors },
      heading: { ...defaultHeading },
    },

    content: [
      {
        id: uuidv4(),
        name: '',
        link: '',
        subtitle: '',
        startDate: '',
        endDate: '',
        description: '',
        hidden: false,
      },
    ],
  },
};

export const createNewSection = type => {
  const template = SECTION_TEMPLATES[type];

  if (!template) return null;

  const newSection = JSON.parse(
    JSON.stringify(template)
  );

  newSection.id = uuidv4();

  if (Array.isArray(newSection.content)) {
    newSection.content = newSection.content.map(item => ({
      ...item,
      id: uuidv4(),
    }));
  }

  if (type === 'personalInfo') {
    newSection.content.links =
      newSection.content.links.map(item => ({
        ...item,
        id: uuidv4(),
      }));

    newSection.content.details =
      newSection.content.details.map(item => ({
        ...item,
        id: uuidv4(),
      }));
  }

  return newSection;
};

export const initialGlobalSettings = {
  fontFamily: 'Arial, Helvetica, sans-serif',
  fontSize: '9.5pt',
  pageMargins: '14mm',
  lineHeight: '1.2',
  compactMode: true,
  primaryColor: '#000000',
  secondaryColor: '#555555',
};

export const initialSections = [
  createNewSection('personalInfo'),
  createNewSection('summary'),
];