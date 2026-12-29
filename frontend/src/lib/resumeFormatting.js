export const A4_HEIGHT_PX = (297 / 25.4) * 96;

export const compactProfiles = [
  {
    fontSize: '10pt',
    pageMargins: '16mm',
    lineHeight: '1.25',
    entrySpacing: '6px',
  },
  {
    fontSize: '9.5pt',
    pageMargins: '14mm',
    lineHeight: '1.2',
    entrySpacing: '4px',
  },
  {
    fontSize: '9pt',
    pageMargins: '12mm',
    lineHeight: '1.15',
    entrySpacing: '2px',
  },
];

// Default skill categories
const SKILL_CATEGORIES = {

  'Languages': [
    'javascript',
    'typescript',
    'python',
    'c',
    'c++',
    'c#',
    'java',
    'go',
    'golang',
    'rust',
    'php',
    'ruby',
    'kotlin',
    'swift',
  ],

  'Frontend': [
    'html',
    'html5',
    'css',
    'css3',
    'react',
    'react.js',
    'reactjs',
    'next.js',
    'nextjs',
    'vue.js',
    'angular',
    'tailwind css',
    'bootstrap',
    'redux',
    'vite',
  ],

  'Backend': [
    'node.js',
    'nodejs',
    'node',
    'express.js',
    'expressjs',
    'express',
    'fastapi',
    'rest api',
    'rest apis',
    'restful apis',
    'graphql',
    'flask',
    'django',
    'spring boot',
    'websocket',
    'websockets',
    'socket.io',
    'microservices',
  ],

  'Agentic AI': [
    'langchain',
    'langgraph',
    'rag',
    'retrieval augmented generation',
    'retrieval-augmented generation',
    'vector databases',
    'prompt engineering',
    'ai agents',
    'agentic ai',
    'llms',
    'llm',
    'gemini',
    'openai',
    'tool calling',
    'chromadb',
    'pinecone',
    'faiss',
  ],

  'Databases & Caching': [
    'mongodb',
    'mongodb atlas',
    'mysql',
    'postgresql',
    'postgres',
    'sqlite',
    'sql',
    'mongoose',
    'redis',
    'prisma',
    'firebase',
  ],

  'DevOps & Scaling': [
    'docker',
    'docker compose',
    'nginx',
    'pm2',
    'k6',
    'aws',
    'aws ec2',
    'aws ecs',
    'aws s3',
    'kubernetes',
    'load balancing',
    'horizontal scaling',
    'ci/cd',
    'github actions',
    'linux',
  ],

  'CS & Design Fundamentals': [
    'dsa',
    'data structures',
    'algorithms',
    'data structures & algorithms',
    'data structures and algorithms',
    'oop',
    'oops',
    'object-oriented programming',
    'solid',
    'solid principles',
    'system design',
    'dbms',
    'os',
    'operating systems',
    'cn',
    'cns',
    'computer networks',
    'design patterns',
  ],

  'Authentication': [
    'jwt',
    'bcrypt',
    'bcryptjs',
    'rbac',
    'oauth',
    'oauth 2.0',
    'passport.js',
    'authentication',
    'authorization',
  ],

  'Tools': [
    'git',
    'github',
    'postman',
    'vs code',
    'vscode',
    'swagger',
    'jira',
    'figma',
  ],

};


// Automatically determine category
function detectCategory(skillName) {

  const normalized = skillName
    .trim()
    .toLowerCase();

  for (const [category, skills] of Object.entries(
    SKILL_CATEGORIES
  )) {

    if (skills.includes(normalized)) {

      return category;

    }

  }

  return 'Other Skills';

}


// Group skills into professional category-based rows
export function groupProfessionalSkills(skills = []) {

  const groups = new Map();

  const addToGroup = (category, value) => {

    const cleanCategory =
      category.trim() || 'Other Skills';

    const cleanValue =
      value.trim();

    if (!cleanValue) return;

    if (!groups.has(cleanCategory)) {

      groups.set(cleanCategory, []);

    }

    const existingSkills =
      groups.get(cleanCategory);

    const alreadyExists =
      existingSkills.some(
        skill =>
          skill.toLowerCase() === cleanValue.toLowerCase()
      );

    if (!alreadyExists) {

      existingSkills.push(cleanValue);

    }

  };

  skills.forEach(skill => {

    if (!skill || skill.hidden) return;

    const name =
      typeof skill === 'string'
        ? skill.trim()
        : String(skill.name || '').trim();

    if (!name) return;

    // Case 1: Explicit category field exists
    if (
      typeof skill === 'object' &&
      skill.category
    ) {

      name.split(',').forEach(value => {

        addToGroup(
          String(skill.category),
          value
        );

      });

      return;

    }

    // Case 2: Category included in skill name
    // Example: Languages: JavaScript, Python
    const colonIndex = name.indexOf(':');

    if (colonIndex > 0) {

      const category = name
        .slice(0, colonIndex)
        .trim();

      const values = name
        .slice(colonIndex + 1)
        .split(',');

      values.forEach(value => {

        addToGroup(category, value);

      });

      return;

    }

    // Case 3: AI generates individual skills
    // Example: JavaScript, Node.js, Redis
    const individualSkills = name
      .split(',')
      .map(value => value.trim())
      .filter(Boolean);

    individualSkills.forEach(value => {

      const category = detectCategory(value);

      addToGroup(category, value);

    });

  });

  // Keep categories in professional resume order
  const categoryOrder = [
    ...Object.keys(SKILL_CATEGORIES),
    'Other Skills',
  ];

  const getOrder = category => {

    const index = categoryOrder.indexOf(category);

    return index === -1
      ? categoryOrder.length
      : index;

  };

  return Array.from(groups.entries())

    .sort(
      ([categoryA], [categoryB]) =>
        getOrder(categoryA) - getOrder(categoryB)
    )

    .map(([category, values]) => ({
      category,
      text: values.join(', '),
    }));

}


// Create Compact Resume
export function createCompactResume(
  sections,
  globalSettings,
  profile = compactProfiles[1]
) {

  const updatedSettings = {
    ...globalSettings,

    fontFamily:
      'Arial, Helvetica, sans-serif',

    fontSize: profile.fontSize,

    pageMargins: profile.pageMargins,

    lineHeight: profile.lineHeight,

    compactMode: true,
  };

  const updatedSections = sections.map(section => {

    const settings = section.settings || {};

    const newSettings = {

      ...settings,

      spacing: {

        ...settings.spacing,

        lineHeight: profile.lineHeight,

        entrySpacing: profile.entrySpacing,

        marginLR: '0px',

        marginTB: '0px',

      },

      heading: {

        ...settings.heading,

        style: 'BottomLine',

        capitalization: 'Capitalize',

        size: 'S',

        icon: 'None',

      },

    };

    if (section.type === 'personalInfo') {

      newSettings.showPhoto = false;

      newSettings.align = 'center';

    }

    if (section.type === 'skills') {

      newSettings.displayStyle = 'professional';

      newSettings.levelStyle = 'none';

      newSettings.gridColumns = '1';

      newSettings.spacing.entrySpacing = '2px';

    }

    if (
      section.type === 'projects' ||
      section.type === 'certifications'
    ) {

      newSettings.layout = 'Grid';

      newSettings.gridStyle = 'Grid-1';

    }

    return {

      ...section,

      settings: newSettings,

    };

  });

  return {

    sections: updatedSections,

    globalSettings: updatedSettings,

  };

}


// Measure Actual Resume Height
export function getResumeHeight(element) {

  if (!element) return Infinity;

  return Math.max(

    element.getBoundingClientRect().height,

    element.scrollHeight

  );

}