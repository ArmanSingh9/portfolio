/**
 * VERIFIED PORTFOLIO KNOWLEDGE BASE & HINGLISH/ENGLISH LEXICON
 * Arman Singh — Portfolio
 * 100% client-side retrieval knowledge corpus grounded strictly in verified
 * portfolio sections, projects, skills, education, certifications, and links.
 */

export const KNOWLEDGE_NODES = [
  {
    id: 'about',
    label: 'About',
    color: 'yellow',
    prompt: 'Tell me about Arman.',
    href: '#about'
  },
  {
    id: 'education',
    label: 'Education',
    color: 'pink',
    prompt: 'Where are you studying?',
    href: '#education'
  },
  {
    id: 'skills',
    label: 'Skills',
    color: 'mint',
    prompt: 'What are your technical skills?',
    href: '#skills'
  },
  {
    id: 'projects',
    label: 'Projects',
    color: 'orange',
    prompt: 'Explain your container project.',
    href: '#projects'
  },
  {
    id: 'certifications',
    label: 'Certifications',
    color: 'lavender',
    prompt: 'Show your certifications.',
    href: '#certifications'
  },
  {
    id: 'coding',
    label: 'Coding Activity',
    color: 'mint',
    prompt: 'Show Arman GitHub and LeetCode coding profiles.',
    href: '#coding-activity'
  },
  {
    id: 'contact',
    label: 'Contact',
    color: 'yellow',
    prompt: 'How can I contact you?',
    href: '#contact'
  },
  {
    id: 'resume',
    label: 'Resume',
    color: 'pink',
    prompt: 'Download your resume.',
    href: 'assets/docs/Arman_Singh_Resume.pdf'
  }
];

export const SUGGESTED_QUESTIONS = [
  'Tell me about Arman.',
  'What are your technical skills?',
  'Explain your container project.',
  'What is TemplateHub?',
  'What was your role in DSAverse?',
  'Where are you studying?',
  'Show your certifications.',
  'How can I contact you?',
  'Download your resume.'
];

export const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'am', 'was', 'were', 'be', 'been', 'being',
  'i', 'me', 'my', 'we', 'our', 'you', 'your', 'yours', 'he', 'him', 'his',
  'it', 'its', 'they', 'them', 'this', 'that', 'these', 'those', 'of', 'in',
  'on', 'at', 'to', 'for', 'with', 'from', 'by', 'as', 'and', 'or', 'do',
  'does', 'did', 'can', 'could', 'would', 'should', 'please', 'pls', 'plz',
  'hai', 'ho', 'hain', 'ka', 'ke', 'ki', 'ko', 'se', 'mein', 'par', 'pe',
  'aur', 'ya', 'ek', 'kar', 'karo', 'mujhe', 'apna', 'apne', 'apni', 'tum',
  'tumhara', 'aap', 'aapka', 'kuch', 'bare', 'baare', 'me'
]);

/**
 * Maps Hinglish phrases, abbreviations, and domain synonyms onto normalized
 * canonical retrieval tokens present in KNOWLEDGE_DOCS.
 */
export const SYNONYM_MAP = {
  // Hinglish conversational terms
  kaun: ['who', 'about', 'arman'],
  kon: ['who', 'about', 'arman'],
  parichay: ['about', 'arman', 'introduction'],
  intro: ['about', 'arman', 'introduction'],
  kya: ['what'],
  kaisa: ['how', 'about'],
  kaise: ['how', 'contact'],
  kahan: ['where', 'education', 'college', 'lpu'],
  kidhar: ['where', 'education', 'college', 'lpu'],
  padhai: ['education', 'study', 'studying', 'university', 'lpu', 'school'],
  padh: ['education', 'study', 'studying', 'university', 'lpu'],
  padhte: ['education', 'study', 'studying', 'lpu'],
  shiksha: ['education', 'degree', 'school'],
  college: ['education', 'university', 'lpu', 'lovely'],
  uni: ['university', 'education', 'lpu'],
  btech: ['btech', 'education', 'cse', 'lpu'],
  marks: ['cgpa', 'percentage', 'score', 'education'],
  result: ['cgpa', 'percentage', 'score', 'education'],
  hunar: ['skills', 'technologies', 'stack'],
  aata: ['skills', 'know', 'technologies'],
  jaante: ['skills', 'know', 'technologies'],
  kaam: ['projects', 'built', 'work'],
  banaya: ['projects', 'built', 'developed'],
  bnaya: ['projects', 'built', 'developed'],
  banayi: ['projects', 'built'],
  dikhao: ['show', 'view'],
  batao: ['tell', 'explain', 'show'],
  bata: ['tell', 'explain'],
  bataiye: ['tell', 'explain'],
  sampark: ['contact', 'email', 'linkedin'],
  baat: ['contact', 'email', 'reach'],
  milna: ['contact', 'email'],
  pramanpatra: ['certifications', 'certificates'],
  cert: ['certifications', 'certificates'],
  certs: ['certifications', 'certificates'],
  certificate: ['certifications', 'certificates'],
  cv: ['resume', 'pdf', 'download'],
  biodata: ['resume', 'about'],
  // Technical aliases
  cpp: ['cpp', 'c++', 'programming'],
  cprogramming: ['c', 'programming', 'container', 'codingtantra'],
  js: ['javascript', 'web'],
  node: ['nodejs', 'backend'],
  nodejs: ['nodejs', 'backend', 'express'],
  express: ['expressjs', 'backend', 'rest'],
  expressjs: ['expressjs', 'backend'],
  react: ['reactjs', 'frontend', 'dsaverse'],
  reactjs: ['reactjs', 'frontend'],
  mongo: ['mongodb', 'database', 'nosql'],
  db: ['database', 'mongodb', 'mysql', 'dbms'],
  dbms: ['dbms', 'database', 'infosys'],
  os: ['operating', 'systems', 'linux', 'container'],
  algo: ['dsa', 'algorithms', 'leetcode', 'dsaverse'],
  dsa: ['dsa', 'algorithms', 'leetcode', 'codechef', 'gfg', 'dsaverse'],
  docker: ['container', 'basic', 'linux', 'namespaces', 'syscalls'],
  container: ['container', 'basic', 'linux', 'syscalls', 'chroot', 'clone'],
  syscall: ['syscalls', 'clone', 'chroot', 'execve', 'linux', 'container'],
  syscalls: ['syscalls', 'clone', 'chroot', 'execve', 'linux', 'container'],
  namespace: ['namespaces', 'pid', 'uts', 'isolation', 'container'],
  namespaces: ['namespaces', 'pid', 'uts', 'isolation', 'container'],
  template: ['templatehub', 'templates', 'sharing', 'mongodb'],
  templatehub: ['templatehub', 'templates', 'sharing', 'mongodb', 'express'],
  dsaverse: ['dsaverse', 'admin', 'team', 'cms', 'security', 'jwt'],
  admin: ['admin', 'panel', 'dsaverse', 'cms', 'security'],
  team: ['team', 'collaborative', 'dsaverse', 'five'],
  github: ['github', 'repositories', 'coding', 'armansingh9'],
  leetcode: ['leetcode', 'coding', 'dsa', 'armansingh9'],
  codechef: ['codechef', 'coding', 'arman_singh02'],
  gfg: ['geeksforgeeks', 'coding', 'armansingh'],
  geeksforgeeks: ['geeksforgeeks', 'coding', 'armansingh'],
  mail: ['email', 'contact', 'gmail'],
  gmail: ['email', 'contact'],
  linkedin: ['linkedin', 'contact', 'profile'],
  intern: ['internship', 'internships', 'open', 'available', 'about'],
  internship: ['internship', 'internships', 'open', 'available', 'about'],
  hire: ['internship', 'contact', 'resume', 'skills']
};

export const KNOWLEDGE_DOCS = [
  {
    id: 'about-arman',
    title: 'About Arman Singh',
    nodes: ['about', 'education', 'skills', 'projects'],
    keywords: ['arman', 'singh', 'who', 'about', 'student', 'developer', 'lpu', 'internship', 'open', 'interests', 'bio', 'explore', 'exploring'],
    content:
      'Arman Singh B.Tech Computer Science CSE student Lovely Professional University LPU Phagwara full-stack developer backend systems C++ problem solver operating systems Linux DSA open to internships software development',
    answer:
      "Arman Singh is a B.Tech Computer Science and Engineering student at Lovely Professional University (LPU) and is currently open to internships. He focuses on full-stack web development, backend systems, Data Structures & Algorithms, and low-level operating systems concepts—highlighted by 3 featured projects, 7 verified certifications, and a 6.80 CGPA.",
    links: [
      { label: 'About Section', href: '#about', type: 'section' },
      { label: 'Download Resume', href: 'assets/docs/Arman_Singh_Resume.pdf', type: 'external', download: true }
    ]
  },
  {
    id: 'technical-skills',
    title: 'Technical Skills & Stack',
    nodes: ['skills', 'projects', 'about'],
    keywords: ['skills', 'stack', 'tech', 'technologies', 'languages', 'frontend', 'backend', 'database', 'databases', 'tools', 'c', 'cpp', 'java', 'javascript', 'react', 'nodejs', 'expressjs', 'mongodb', 'mysql', 'linux', 'git', 'postman'],
    content:
      'Programming Languages C C++ Java JavaScript SQL Frontend HTML5 CSS3 React.js Tailwind CSS Vite Backend Node.js Express.js REST APIs JWT Databases MySQL MongoDB Mongoose Developer Tools VS Code Git GitHub Postman npm Linux Vercel Render Computer Science DSA DBMS Operating Systems Computer Networks Soft Skills teamwork communication adaptability',
    answer:
      "Arman works across 7 skill groups: Languages (C, C++, Java, JavaScript, SQL), Frontend (HTML5, CSS3, React.js, Tailwind CSS, Vite), Backend (Node.js, Express.js, REST APIs, JWT), Databases (MySQL, MongoDB, Mongoose), Tools (VS Code, Git, GitHub, Postman, npm, Linux, Vercel, Render), CS Fundamentals (DSA, DBMS, Operating Systems, Computer Networks), plus collaborative soft skills.",
    links: [
      { label: 'Explore 3D Stack Globe', href: '#skills', type: 'section' },
      { label: 'View Projects', href: '#projects', type: 'section' }
    ]
  },
  {
    id: 'project-container',
    title: 'Basic Container System (Project 01)',
    nodes: ['projects', 'skills', 'coding'],
    keywords: ['container', 'basic', 'linux', 'syscalls', 'clone', 'chroot', 'execve', 'pid', 'uts', 'namespaces', 'isolation', 'c', 'nodejs', 'dashboard', 'runtime', 'docker'],
    content:
      'Basic Container System lightweight Docker-like container runtime C programming Linux system calls clone PID namespace UTS namespace chroot execve process isolation filesystem sandboxing Node.js Express web dashboard streaming output 40 Linux commands sole developer',
    answer:
      "Basic Container System is a lightweight Docker-like container runtime Arman built from scratch as the sole developer in C using direct Linux system calls. It uses clone() with CLONE_NEWPID and CLONE_NEWUTS flags for process and hostname isolation, chroot() for rootfs sandboxing before execve(), and pairs with a Node.js & Express web dashboard verified across 40+ Linux utilities.",
    links: [
      { label: 'See Project 01 Showcase', href: '#projects', type: 'section' },
      { label: 'GitHub Repository', href: 'https://github.com/ArmanSingh9/basic-container-c', type: 'external' }
    ]
  },
  {
    id: 'project-templatehub',
    title: 'TemplateHub (Project 02)',
    nodes: ['projects', 'skills'],
    keywords: ['templatehub', 'template', 'templates', 'sharing', 'platform', 'mongodb', 'express', 'crud', 'ratings', 'leaderboard', 'categories', 'render', 'vercel', 'fullstack'],
    content:
      'TemplateHub Full-Stack Template Sharing Platform upload discover rate download reusable templates 7 categories Education Business Design Technology Healthcare Legal Marketing community rating popularity ranking creator leaderboard REST API Express.js MongoDB JavaScript HTML5 CSS3 Node.js Vercel Render',
    answer:
      "TemplateHub is a full-stack web platform Arman built for uploading, discovering, rating, and downloading reusable templates. It features Express.js REST APIs with MongoDB persistence, dynamic filtering across 7 categories (Education, Business, Design, Technology, Healthcare, Legal, Marketing), community ratings, and creator leaderboards, deployed across Render and Vercel.",
    links: [
      { label: 'View in Projects', href: '#projects', type: 'section' },
      { label: 'Live Demo', href: 'https://the-template-hub-frontend.onrender.com/', type: 'external' },
      { label: 'GitHub Repo', href: 'https://github.com/ArmanSingh9/TemplateSharingPlatform', type: 'external' }
    ]
  },
  {
    id: 'project-dsaverse',
    title: 'DSAverse & Team Role (Project 03)',
    nodes: ['projects', 'skills', 'coding'],
    keywords: ['dsaverse', 'dsa', 'verse', 'team', 'role', 'admin', 'panel', 'cms', 'security', 'jwt', 'bcrypt', 'oauth', 'helmet', 'react', 'vite', 'topics', 'collaborative'],
    content:
      'DSAverse AI-Powered DSA Learning Visualization Platform collaborative 5-member team 10 modules Arman Admin Panel Lead CMS dynamic content management 22 published DSA topics algorithms problems quizzes React.js Vite Tailwind CSS Node.js Express.js MongoDB Atlas Mongoose JWT Bcrypt Google OAuth Helmet rate limiting',
    answer:
      "DSAverse is a 10-module DSA learning platform built collaboratively by a 5-member team. Arman's core responsibility was designing and building the centralized Admin Panel CMS (managing 22 published DSA topics, algorithms, problems, and quizzes without code deploys) along with security protections using JWT, Bcrypt, Google OAuth, Helmet, and Express rate limiting.",
    links: [
      { label: 'View in Projects', href: '#projects', type: 'section' },
      { label: 'Live Site', href: 'https://dsa-verse-ten.vercel.app/', type: 'external' },
      { label: 'GitHub Repo', href: 'https://github.com/Saikat-Hossain-4/dsaVerse', type: 'external' }
    ]
  },
  {
    id: 'education-journey',
    title: 'Education Journey',
    nodes: ['education', 'about'],
    keywords: ['education', 'study', 'studying', 'college', 'university', 'lpu', 'lovely', 'professional', 'cgpa', 'school', 'shree', 'jee', 'chitrakoot', 'percentage', '12th', '10th', 'class', 'degree', 'btech', 'journey'],
    content:
      'Education Bachelor of Technology B.Tech Computer Science and Engineering Lovely Professional University LPU Phagwara Punjab August 2024 Present CGPA 6.80 Senior Secondary Class XII Shree Jee International School Chitrakoot Uttar Pradesh April 2022 May 2023 73.4% Secondary Class X April 2020 May 2021 79%',
    answer:
      "Arman is currently pursuing a B.Tech in Computer Science and Engineering at Lovely Professional University (Phagwara, Punjab; August 2024 – Present) with a CGPA of 6.80. Previously, he completed Senior Secondary (Class XII, 73.4%, April 2022 – May 2023) and Secondary (Class X, 79%, April 2020 – May 2021) at Shree Jee International School in Chitrakoot, Uttar Pradesh.",
    links: [
      { label: 'Education Timeline', href: '#education', type: 'section' }
    ]
  },
  {
    id: 'certifications-list',
    title: 'Certifications (7 Verified)',
    nodes: ['certifications', 'education', 'skills'],
    keywords: ['certifications', 'certification', 'certificates', 'certificate', 'certs', 'infosys', 'springboard', 'dbms', 'neocolab', 'iamneo', 'nasscom', 'genai', 'codingtantra', 'proctored', 'cpp', 'hp', 'life', 'marketing'],
    content:
      '7 certifications 1 Database Management System Part - 2 Infosys Springboard August 14 2026 2 Data Structure and Algorithm neo colab LPU iamneo January 16 2026 3 GEN AI NASSCOM SFJ February 19 2026 4 Computer Programming 72 Hours iamneo LPU May 5 2025 5 C Programming Proctored Exam Coding Tantra January 24 2025 6 Programming Using C++ Infosys August 2025 7 Social Media Marketing HP LIFE September 2024',
    answer:
      "Arman holds 7 certifications: (1) Database Management System Part-2 (Infosys Springboard, Aug 2026), (2) Data Structure and Algorithm (neo colab / LPU, Jan 2026), (3) GEN AI NASSCOM (SFJ / NASSCOM, Feb 2026), (4) Computer Programming 72 Hours (iamneo / LPU, May 2025), (5) C Programming with Proctored Exam (Coding Tantra, Jan 2025), (6) Programming Using C++ (Infosys, Aug 2025), and (7) Social Media Marketing (HP LIFE, Sep 2024).",
    links: [
      { label: 'Inspect Certificates', href: '#certifications', type: 'section' }
    ]
  },
  {
    id: 'coding-profiles',
    title: 'Coding Activity & Competitive Profiles',
    nodes: ['coding', 'skills', 'projects'],
    keywords: ['coding', 'activity', 'github', 'leetcode', 'codechef', 'geeksforgeeks', 'gfg', 'armansingh9', 'arman_singh02', 'armansingh', 'heatmap', 'problems', 'solved', 'profile', 'profiles'],
    content:
      'Coding Activity GitHub ArmanSingh9 LeetCode ArmanSingh9 CodeChef arman_singh02 GeeksforGeeks armansingh public repositories contribution heatmap problem solving DSA practice',
    answer:
      "Arman actively tracks projects and DSA practice across four platforms: GitHub (@ArmanSingh9) with live repository metrics and contribution heatmap, LeetCode (@ArmanSingh9) with solved difficulty breakdowns and recent submissions, CodeChef (@arman_singh02), and GeeksforGeeks (@armansingh).",
    links: [
      { label: 'Coding Dashboard', href: '#coding-activity', type: 'section' },
      { label: 'GitHub Profile', href: 'https://github.com/ArmanSingh9', type: 'external' },
      { label: 'LeetCode Profile', href: 'https://leetcode.com/u/ArmanSingh9/', type: 'external' }
    ]
  },
  {
    id: 'contact-channels',
    title: 'Contact & Social Channels',
    nodes: ['contact', 'about', 'resume'],
    keywords: ['contact', 'email', 'mail', 'gmail', 'linkedin', 'github', 'reach', 'connect', 'hire', 'message', 'hi', 'internship'],
    content:
      'Contact Arman Singh email arman9ram03@email.com LinkedIn linkedin.com/in/arman-singh9a3 GitHub github.com/ArmanSingh9 open to internships software engineering backend fullstack opportunities',
    answer:
      "You can reach Arman directly via email at arman9ram03@email.com, connect on LinkedIn (linkedin.com/in/arman-singh9a3), or browse his code on GitHub (github.com/ArmanSingh9). He is currently open to internship opportunities in software, backend, and full-stack development.",
    links: [
      { label: 'Contact Section', href: '#contact', type: 'section' },
      { label: 'Email Arman', href: 'mailto:arman9ram03@email.com', type: 'external' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arman-singh9a3/', type: 'external' }
    ]
  },
  {
    id: 'resume-document',
    title: 'Resume PDF Download',
    nodes: ['resume', 'about', 'contact'],
    keywords: ['resume', 'cv', 'pdf', 'download', 'document', 'file', 'biodata', 'summary'],
    content:
      'Download Arman Singh verified resume PDF assets/docs/Arman_Singh_Resume.pdf education B.Tech CSE projects skills certifications',
    answer:
      "You can download or view Arman Singh's verified PDF resume directly using the link below, or from the document icon button in the floating top navigation bar.",
    links: [
      { label: 'Download Resume (PDF)', href: 'assets/docs/Arman_Singh_Resume.pdf', type: 'external', download: true },
      { label: 'View About & Highlights', href: '#about', type: 'section' }
    ]
  }
];
