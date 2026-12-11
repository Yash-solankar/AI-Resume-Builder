'use client';
import { v4 as uuidv4 } from 'uuid'; // Use uuid for more robust IDs

/**
 * SECTION_TEMPLATES
 * This object defines the "schema" or "default state" for every
 * possible section a user can add to their resume.
 *
 * - `type`: Matches the component that will render it.
 * - `name`: User-friendly name for the "Add Section" modal.
 * - `settings`: Default UI/style settings. These are what the user
 * will change in the "Style" panel.
 * - `content`: Default data fields. These are what the user
 * will fill in the "Content" panel.
 */

export const SECTION_TEMPLATES = {
    personalInfo: {
        type: 'personalInfo',
        name: 'Personal Info',
        settings: {
        sectionTitle: 'Personal Info',
        showSectionTitle: false,
        align: 'left',
        showPhoto: true,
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
        links: [ { id: uuidv4(), label: 'LinkedIn', url: '' }, { id: uuidv4(), label: 'GitHub', url: '' } ],
        details: [ { id: uuidv4(), label: 'Nationality', value: '' } ],
        }
    },
    summary: {
        type: 'summary',
        name: 'Summary',
        settings: {
            sectionTitle: 'Professional Summary',
            spacing: { lineHeight: '1.5' },
        },
        content: { text: '' }
    },
    experience: {
        type: 'experience',
        name: 'Experience',
        settings: {
        sectionTitle: 'Work Experience',
        showSectionTitle: true,
        titleFirst: true,
        groupPromotions: false,
        spacing: { entrySpacing: '16px', lineHeight: '1.5' },
        },
        content: [ { id: uuidv4(), title: '', company: '', location: '', dates: '', description: '', hidden: false } ]
    },
    education: {
        type: 'education',
        name: 'Education',
        settings: {
        sectionTitle: 'Education',
        showSectionTitle: true,
        degreeFirst: true,
        spacing: { entrySpacing: '12px', lineHeight: '1.5' },
        },
        content: [ { id: uuidv4(), degree: '', institution: '', location: '', date: '', gpa: '', hidden: false } ]
    },
    skills: {
        type: 'skills',
        name: 'Skills',
        settings: {
            sectionTitle: 'Skills',
            showSectionTitle: true, // Default to show
            displayStyle: 'grid',
            gridColumns: '2',
            compactStyle: 'bullet',
            levelStyle: 'bar',
            spacing: {
                entrySpacing: '8px',
                lineHeight: '1.5',
                marginLR: '0px', // Added margin
                marginTB: '0px',  // Added margin
            },
            // --- ADDED Colors ---
            colors: {
                colorType: 'Basic',
                accent: '#3b82f6',
                applyAccent: [], // Default empty
            },
            // --- Ensure heading exists ---
            heading: {
                style: 'BottomLine',
                capitalization: 'Uppercase',
                size: 'M',
                icon: 'None',
            }
        },
        content: [
        { id: uuidv4(), name: 'React', level: 'expert' },
        { id: uuidv4(), name: 'Node.js', level: 'proficient' }
        ]
    },

    certifications: {
        type: 'certifications',
        name: 'Certificates',
        settings: {
            sectionTitle: 'Certificates',
            showSectionTitle: true,
            layout: 'Grid',
            gridStyle: 'Grid-1',
            spacing: { lineHeight: '1.5', marginLR: '0px', marginTB: '0px', entrySpacing: '10px' },
            colors: { colorType: 'Basic', accent: '#3b82f6', applyAccent: ['Dots/Bars/Bubbles'] },
            heading: { style: 'DoubleLine', capitalization: 'Capitalize', size: 'M', icon: 'Filled' }
        },
        content: [ { id: uuidv4(), name: 'Certified JavaScript Developer', link: 'https://example.com/certificate/123', description: '<p>Completed an intensive course on advanced JS topics.</p>', hidden: false } ]
    },
    projects: {
        type: 'projects',
        name: 'Projects',
        content: [ { id: uuidv4(), name: 'AI Resume Builder', link: 'https://github.com/...', subtitle: 'AI-Powered Resume Editor', startDate: '08/2023', endDate: 'Present', description: '<p>Built a React-based SPA with a live preview...</p>', hidden: false } ],
        settings: {
            sectionTitle: 'Projects',
            showSectionTitle: true,
            layout: 'Grid',
            gridStyle: 'Grid-1',
            spacing: { lineHeight: '1.5', marginLR: '0px', marginTB: '20px', entrySpacing: '24px' },
            colors: { colorType: 'Basic', accent: '#3b82f6', applyAccent: [] },
            heading: { style: 'DoubleLine', capitalization: 'Capitalize', size: 'M', icon: 'Filled' }
        }
    },
};

/**
 * Creates a deep copy of a section template to be added to the state.
 * @param {string} type - The key of the template to use (e.g., 'experience').
 * @returns {object} A new section object with a unique ID and fresh content.
 */
export const createNewSection = (type) => {
    const template = SECTION_TEMPLATES[type];
    if (!template) return null;
    const newSection = JSON.parse(JSON.stringify(template));
    newSection.id = uuidv4();
    if (Array.isArray(newSection.content)) {
        newSection.content = newSection.content.map(item => ({ ...item, id: uuidv4() }));
    }
    return newSection;
};

/**
 * Defines the initial state of the resume builder
 */
export const initialGlobalSettings = {
    fontFamily: '"Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif',
    fontSize: '10pt',
    pageMargins: '20mm',
    primaryColor: '#000000',
    secondaryColor: '#555555',
};

export const initialSections = [
    createNewSection('personalInfo'),
    createNewSection('summary')
];

