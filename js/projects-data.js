/**
 * FEATURED PROJECTS DATA MODEL
 * Arman Singh — Portfolio
 * Centralized source of truth for showcase cards, previews, and case-study modals.
 */

export const PROJECTS_DATA = [
  {
    id: 'basic-container-system',
    number: '01',
    theme: 'orange-yellow',
    category: 'Systems Programming',
    tag: 'Linux Internals • Process Isolation',
    badge: 'Solo Build',
    title: 'Basic Container System',
    subtitle: 'Lightweight Docker-like Container Runtime',
    shortDescription:
      'Built a lightweight Docker-like container runtime from scratch in C using Linux system calls, creating isolated process and filesystem environments paired with a Node.js web dashboard.',
    contributionSummary:
      'Sole developer — implemented the C container runtime using clone(), PID/UTS namespaces, chroot(), and execve(), along with the Node.js & Express dashboard.',
    keyHighlights: [
      'C programming from scratch using direct Linux system calls',
      'Process isolation via PID and UTS namespaces with chroot() filesystem sandboxing',
      'Node.js & Express web dashboard executing commands and streaming output to browser',
      'Verified across 40+ Linux utilities in isolated execution'
    ],
    technologies: [
      'C Programming',
      'Linux',
      'System Calls',
      'Process Isolation',
      'Namespaces',
      'Node.js Dashboard',
      'Express.js'
    ],
    preview: {
      type: 'screenshot-plus-terminal',
      headerLabel: 'RUNTIME DASHBOARD // C + NODE.JS',
      screenshot: {
        src: 'assets/projects/basic-container-dashboard.png',
        alt: 'Basic Container System web dashboard running isolated Linux commands inside a custom C container runtime with PID and UTS namespaces',
        width: 1280,
        height: 800
      },
      captionLeft: 'Verified Screenshot',
      captionRight: 'Node.js Dashboard → C Syscalls',
      illustrativeTerminal: {
        badge: 'Illustrative Output',
        label: 'Simulated container startup sequence',
        lines: [
          { kind: 'cmd', text: '$ ./container_run --uts sandbox-01 /bin/sh' },
          { kind: 'out', text: '[syscall] clone(CLONE_NEWPID | CLONE_NEWUTS) -> isolated pid 1' },
          { kind: 'out', text: '[sandbox] chroot("/var/rootfs") + execve("/bin/sh") -> ok' },
          { kind: 'accent', text: '[bridge]  Node.js dashboard streaming stdout/stderr (:3000)' }
        ]
      }
    },
    caseStudy: {
      problem:
        'Mainstream container engines wrap process isolation inside heavy daemons that hide how Linux kernel namespaces, chroot sandboxes, and syscall primitives work underneath.',
      myContribution:
        'Sole developer. Engineered the container runtime in C using low-level syscalls, configured namespace flags and root filesystem confinement, and built the Node.js/Express dashboard to drive and stream container commands.',
      architecture: [
        'Process & Hostname Isolation: Invoked clone() with CLONE_NEWPID and CLONE_NEWUTS flags so each container gets its own PID tree and isolated hostname.',
        'Filesystem Confinement: Executed chroot() to lock the containerized process inside a dedicated root filesystem prior to launching commands via execve().',
        'Node.js Dashboard Bridge: Built an Express server that spawns the compiled C runtime on demand, captures stdout/stderr streams, and renders live output in the browser.'
      ],
      capabilities:
        'Executes 40+ standard Linux commands inside isolated PID, UTS, and rootfs boundaries without affecting the host system.'
    },
    githubUrl: 'https://github.com/ArmanSingh9/basic-container-c',
    liveUrl: null,
    liveLabel: null
  },
  {
    id: 'templatehub',
    number: '02',
    theme: 'mint-lavender',
    category: 'Full-Stack Web',
    tag: 'REST API • MongoDB',
    badge: 'Full-Stack Application',
    title: 'TemplateHub',
    subtitle: 'Full-Stack Template Sharing Platform',
    shortDescription:
      'Developed a full-stack web platform for uploading, discovering, rating, and downloading reusable templates across seven curated categories with persistent storage.',
    contributionSummary:
      'Full-stack developer — architected RESTful Express APIs, designed MongoDB schemas, built category filtering across 7 domains, and implemented community ratings.',
    keyHighlights: [
      'Complete CRUD lifecycle for uploading, editing, discovering, and downloading templates',
      'Dynamic filtering across Education, Business, Design, Technology, Healthcare, Legal, and Marketing',
      'Interactive community rating system, popularity sorting, and creator leaderboard',
      'Express.js REST APIs backed by indexed MongoDB collections (deployed on Vercel & Render)'
    ],
    technologies: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Git',
      'Vercel',
      'Render'
    ],
    preview: {
      type: 'illustrative-browser',
      headerLabel: 'the-template-hub-frontend.onrender.com',
      illustrativeBadge: 'Illustrative Interface Preview',
      categories: [
        'Education',
        'Business',
        'Design',
        'Technology',
        'Healthcare',
        'Legal',
        'Marketing'
      ],
      modules: [
        {
          title: 'Upload & CRUD API',
          detail: 'REST validation · Express + MongoDB persistence'
        },
        {
          title: 'Community Ratings',
          detail: 'Popularity sorting & creator leaderboard'
        },
        {
          title: 'Instant Discovery',
          detail: 'Multi-category query filtering & downloads'
        }
      ],
      captionLeft: 'Illustrative UI Mockup',
      captionRight: 'Express REST API · MongoDB'
    },
    caseStudy: {
      problem:
        'Students and creators often struggle to find a focused, fast platform to upload, preview, rate, and share reusable templates without wading through bloated marketplaces.',
      myContribution:
        'Designed and implemented the end-to-end full-stack platform, including RESTful Node.js/Express endpoints, MongoDB schemas with category/rating indexes, and responsive client-side filtering and uploads.',
      architecture: [
        'REST API Layer: Structured Express endpoints handling template uploads, metadata CRUD operations, download tracking, and community rating updates.',
        'MongoDB Schema & Indexing: Modeled template documents and user interactions to support rapid sorting by popularity, ratings, and category.',
        '7-Category Discovery Engine: Built client and query filters spanning Education, Business, Design, Technology, Healthcare, Legal, and Marketing.'
      ],
      capabilities:
        'Full create-read-update-delete workflow, automated popularity ranking, creator leaderboard, and live deployment across Vercel and Render.'
    },
    githubUrl: 'https://github.com/ArmanSingh9/TemplateSharingPlatform',
    liveUrl: 'https://the-template-hub-frontend.onrender.com/',
    liveLabel: 'Live Demo'
  },
  {
    id: 'dsaverse',
    number: '03',
    theme: 'pink-yellow',
    category: 'Collaborative Platform',
    tag: 'Team of 5 • Admin Architecture & Security',
    badge: 'Team Project (5 Members)',
    title: 'DSAverse',
    subtitle: 'AI-Powered DSA Learning & Visualization Platform',
    shortDescription:
      'Collaborated within a 5-member team to build a 10-module DSA learning platform, where I architected and implemented the centralized Admin Panel and API security layer.',
    contributionSummary:
      'Admin Panel Lead (5-person team) — engineered the Admin CMS managing 22 published DSA topics, algorithms, problems, and quizzes, plus JWT/Bcrypt/OAuth security.',
    keyHighlights: [
      'Collaborative 5-person agile project spanning 10 integrated platform modules',
      'Built the dedicated Admin Panel CMS managing 22 published DSA topics, algorithms, and quizzes',
      'Enabled live curriculum updates and moderation without touching application source code',
      'Secured routes using JWT authentication, Bcrypt hashing, Google OAuth, Helmet, and rate limiting'
    ],
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'JWT'
    ],
    preview: {
      type: 'screenshot',
      headerLabel: 'ADMIN PANEL // 5-MEMBER TEAM PROJECT',
      screenshot: {
        src: 'assets/projects/dsaverse-admin.png',
        alt: 'DSAverse Admin Panel built by Arman Singh within a 5-person team, displaying curriculum management controls across 22 DSA topics',
        width: 1919,
        height: 943
      },
      captionLeft: 'My Team Contribution: Admin Panel',
      captionRight: 'CMS Across 22 DSA Topics'
    },
    caseStudy: {
      problem:
        'Across a 10-module collaborative DSA learning platform, instructors and team members needed a secure central Admin Panel to publish and maintain topics, problems, and quizzes without pushing code changes.',
      myContribution:
        'Worked as one of 5 team contributors with primary ownership of the Admin Panel architecture, administrative CRUD routes, dynamic CMS workflows for 22 DSA topics, and API security hardening.',
      architecture: [
        'Centralized Admin CMS: Built dedicated React/Vite admin interfaces and Express endpoints to create, update, and publish 22 DSA topics, algorithms, and quizzes.',
        'Role-Based Access Control: Restricted administrative mutations to verified admin accounts separated from standard learner workflows built by teammates.',
        'Defense-in-Depth Security: Integrated JWT sessions, Bcrypt password hashing, Google OAuth integration, Helmet HTTP headers, and Express rate limiting.'
      ],
      capabilities:
        'Decoupled curriculum management from code deployments inside a 5-person full-stack MERN platform.'
    },
    githubUrl: 'https://github.com/Saikat-Hossain-4/dsaVerse',
    liveUrl: 'https://dsa-verse-ten.vercel.app/',
    liveLabel: 'Live Site'
  }
];
