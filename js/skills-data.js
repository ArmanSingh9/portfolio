/**
 * CENTRALIZED TECHNICAL SKILLS DATA & OFFICIAL VECTOR ICONS
 * Arman Singh — Portfolio
 * Single source of truth for the 3D Fibonacci globe and expandable skill cards.
 * Every technology listed is verified from Arman Singh's projects, certs, and resume.
 */

const ICON_PATHS = {
  c: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 8.66 15l-2.6-1.5a7 7 0 1 1 0-7l2.6-1.5A10 10 0 0 0 12 2z"/></svg>',
  cpp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 2a10 10 0 1 0 8.1 15.8l-2.5-1.5a7 7 0 1 1 0-8.6L19.1 6.2A10 10 0 0 0 11 2zm4 9h-1.5V9.5H12V11h-1.5v1.5H12V14h1.5v-1.5H15V11zm5 0h-1.5V9.5H17V11h-1.5v1.5H17V14h1.5v-1.5H20V11z"/></svg>',
  java: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
  js: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M10.5 16.2c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.4.6.8.6.4 0 .6-.2.6-.8V10h1.5v6.2zm6.6.1c0 1.3-1 2-2.6 2-1.3 0-2.2-.5-2.7-1.4l1.2-.8c.3.5.8.8 1.5.8.6 0 1-.2 1-.6 0-.4-.3-.6-1.1-.9l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.2 0-1.2 1-2 2.4-2 1.1 0 1.9.4 2.4 1.2l-1.2.8c-.3-.4-.6-.6-1.2-.6s-.9.3-.9.6c0 .4.3.6 1 .9l.5.2c1.4.5 2.1 1.1 2.1 2.2z"/></svg>',
  sql: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
  html5: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3z"/><path d="M8 8h8l-.4 3.5H9.2l.3 2.5 2.5.8 2.5-.8.2-1.5"/></svg>',
  css3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3z"/><path d="M8 8h8l-.5 4H9m6.2 0-.4 3.5L12 16.5l-2.8-1"/></svg>',
  react: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
  tailwind: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.84 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.16 14.46 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.84 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.16 9.46 12 7 12z"/></svg>',
  vite: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  node: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z"/><path d="M9 15V9l6 6V9"/></svg>',
  express: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M4 12h7M4 17h10M15 9l5 8M20 9l-5 8"/></svg>',
  api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  mongodb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2C9 6.5 7 10 7 13.5a5 5 0 0 0 10 0C17 10 15 6.5 12 2z"/><line x1="12" y1="18" x2="12" y2="22"/></svg>',
  vscode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3l4 2v14l-4 2-10-9-4 3-1-1 4-4-4-4 1-1 4 3 10-9z"/><path d="M17 7v10"/></svg>',
  git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7"/><path d="M6 15.5c0-4 12-2 12-5"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-1.85c-3.05.66-3.7-1.47-3.7-1.47-.5-1.27-1.22-1.6-1.22-1.6-.99-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.69-1.48-2.44-.28-5-1.22-5-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.02 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.15-5.02 5.42.39.34.74 1.01.74 2.04v3.02c0 .29.2.63.76.53A11 11 0 0 0 12 1z"/></svg>',
  postman: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14l7-5-2 7-2-2z"/></svg>',
  npm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 15V9h3v6M14 9v6m0-6h3v6"/></svg>',
  linux: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 10l3 3-3 3M13 16h4"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.2 11a3.5 3.5 0 0 1-.7 8z"/></svg>',
  dsa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M10.5 7l-3.2 8.8M13.5 7l3.2 8.8"/></svg>',
  os: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
  network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.5 9h17M3.5 15h17"/></svg>',
  team: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a4.5 4.5 0 0 1 5 5"/></svg>'
};

export const SKILLS_DATA = [
  {
    id: 'languages',
    number: '01',
    name: 'Programming Languages',
    accent: 'orange',
    defaultExpanded: true,
    description: 'Core languages used across systems programming, backend APIs, web development, and DSA.',
    skills: [
      { name: 'C', icon: ICON_PATHS.c },
      { name: 'C++', icon: ICON_PATHS.cpp },
      { name: 'Java', icon: ICON_PATHS.java },
      { name: 'JavaScript', icon: ICON_PATHS.js },
      { name: 'SQL', icon: ICON_PATHS.sql }
    ]
  },
  {
    id: 'frontend',
    number: '02',
    name: 'Frontend Development',
    accent: 'yellow',
    defaultExpanded: true,
    description: 'Building responsive, accessible interfaces with modern semantic markup, styling, and component UIs.',
    skills: [
      { name: 'HTML5', icon: ICON_PATHS.html5 },
      { name: 'CSS3', icon: ICON_PATHS.css3 },
      { name: 'React.js', icon: ICON_PATHS.react },
      { name: 'Tailwind CSS', icon: ICON_PATHS.tailwind },
      { name: 'Vite', icon: ICON_PATHS.vite }
    ]
  },
  {
    id: 'backend',
    number: '03',
    name: 'Backend Development',
    accent: 'mint',
    defaultExpanded: true,
    description: 'Server-side runtimes, RESTful API architecture, authentication, and security guardrails.',
    skills: [
      { name: 'Node.js', icon: ICON_PATHS.node },
      { name: 'Express.js', icon: ICON_PATHS.express },
      { name: 'REST APIs', icon: ICON_PATHS.api },
      { name: 'JWT', icon: ICON_PATHS.shield }
    ]
  },
  {
    id: 'databases',
    number: '04',
    name: 'Databases',
    accent: 'pink',
    defaultExpanded: false,
    description: 'Relational and NoSQL data modeling, indexing, and persistence workflows.',
    skills: [
      { name: 'MySQL', icon: ICON_PATHS.sql },
      { name: 'MongoDB', icon: ICON_PATHS.mongodb },
      { name: 'Mongoose', icon: ICON_PATHS.mongodb }
    ]
  },
  {
    id: 'tools',
    number: '05',
    name: 'Developer Tools',
    accent: 'lavender',
    defaultExpanded: false,
    description: 'Daily tooling for debugging, API testing, Linux environments, version control, and deployment.',
    skills: [
      { name: 'VS Code', icon: ICON_PATHS.vscode },
      { name: 'Git', icon: ICON_PATHS.git },
      { name: 'GitHub', icon: ICON_PATHS.github },
      { name: 'Postman', icon: ICON_PATHS.postman },
      { name: 'npm', icon: ICON_PATHS.npm },
      { name: 'Linux', icon: ICON_PATHS.linux },
      { name: 'Vercel', icon: ICON_PATHS.cloud },
      { name: 'Render', icon: ICON_PATHS.cloud }
    ]
  },
  {
    id: 'computer-science',
    number: '06',
    name: 'Computer Science',
    accent: 'yellow',
    defaultExpanded: false,
    description: 'Core computer science foundations driving systems-level engineering and algorithmic thinking.',
    skills: [
      { name: 'DSA', icon: ICON_PATHS.dsa },
      { name: 'DBMS', icon: ICON_PATHS.sql },
      { name: 'Operating Systems', icon: ICON_PATHS.os },
      { name: 'Computer Networks', icon: ICON_PATHS.network }
    ]
  },
  {
    id: 'soft-skills',
    number: '07',
    name: 'Soft Skills',
    accent: 'mint',
    defaultExpanded: false,
    description: 'Collaborative engineering habits practiced across team builds and academic projects.',
    skills: [
      { name: 'Team Collaboration', icon: ICON_PATHS.team },
      { name: 'Adaptability', icon: ICON_PATHS.team }
    ]
  }
];

/**
 * 3D Fibonacci Globe Skills (22 verified technologies)
 * [label, weight (1-3), categoryId, iconKey, highlighted]
 */
export const GLOBE_SKILLS = [
  { name: 'C', weight: 2, categoryId: 'languages', icon: ICON_PATHS.c, hot: true },
  { name: 'C++', weight: 3, categoryId: 'languages', icon: ICON_PATHS.cpp, hot: true },
  { name: 'Java', weight: 2, categoryId: 'languages', icon: ICON_PATHS.java, hot: false },
  { name: 'JavaScript', weight: 3, categoryId: 'languages', icon: ICON_PATHS.js, hot: true },
  { name: 'HTML5', weight: 2, categoryId: 'frontend', icon: ICON_PATHS.html5, hot: false },
  { name: 'CSS3', weight: 2, categoryId: 'frontend', icon: ICON_PATHS.css3, hot: false },
  { name: 'SQL', weight: 2, categoryId: 'languages', icon: ICON_PATHS.sql, hot: false },
  { name: 'Node.js', weight: 3, categoryId: 'backend', icon: ICON_PATHS.node, hot: true },
  { name: 'Express.js', weight: 2, categoryId: 'backend', icon: ICON_PATHS.express, hot: true },
  { name: 'MongoDB', weight: 2, categoryId: 'databases', icon: ICON_PATHS.mongodb, hot: false },
  { name: 'MySQL', weight: 2, categoryId: 'databases', icon: ICON_PATHS.sql, hot: false },
  { name: 'Git', weight: 2, categoryId: 'tools', icon: ICON_PATHS.git, hot: false },
  { name: 'GitHub', weight: 2, categoryId: 'tools', icon: ICON_PATHS.github, hot: false },
  { name: 'Postman', weight: 1, categoryId: 'tools', icon: ICON_PATHS.postman, hot: false },
  { name: 'VS Code', weight: 1, categoryId: 'tools', icon: ICON_PATHS.vscode, hot: false },
  { name: 'npm', weight: 1, categoryId: 'tools', icon: ICON_PATHS.npm, hot: false },
  { name: 'Linux', weight: 2, categoryId: 'tools', icon: ICON_PATHS.linux, hot: true },
  { name: 'REST APIs', weight: 2, categoryId: 'backend', icon: ICON_PATHS.api, hot: false },
  { name: 'DSA', weight: 3, categoryId: 'computer-science', icon: ICON_PATHS.dsa, hot: true },
  { name: 'DBMS', weight: 2, categoryId: 'computer-science', icon: ICON_PATHS.sql, hot: false },
  { name: 'Operating Systems', weight: 2, categoryId: 'computer-science', icon: ICON_PATHS.os, hot: false },
  { name: 'Computer Networks', weight: 1, categoryId: 'computer-science', icon: ICON_PATHS.network, hot: false }
];
