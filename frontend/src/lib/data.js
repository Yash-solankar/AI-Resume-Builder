// Default values for dynamic sections in the resume form
export const DYNAMIC_SECTION_DEFAULTS = {
  experience: {
    title: '',
    company: '',
    dates: '',
    description: ''
  },
  projects: {
    name: '',
    technologies: '',
    description: ''
  },
  education: {
    degree: '',
    institution: '',
    year: '',
    description: ''
  },
  publications: {
    title: '',
    authors: '',
    year: ''
  }
};

// Initial resume data structure
export const INITIAL_RESUME_DATA = {
  personalInfo: {
    fullName: '',
    email: '',
    phoneNumber: '',
    address: '',
    link: ''
  },
  summary: '',
  experience: [],
  projects: [],
  education: [],
  publications: [],
  skills: ''
};