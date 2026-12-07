/**
 * FEATURED PROJECTS DATA MODEL
 * Arman Singh — Portfolio
 * Case-study details, architectural highlights, and verified links.
 */

export const PROJECTS_DATA = [
  {
    id: "basic-container-system",
    number: "01",
    tag: "Systems Programming • Linux Internals",
    badge: "Featured System",
    title: "Basic Container System",
    subtitle: "Lightweight Docker-like Container Runtime",
    shortDescription: "Designed a lightweight Docker-like container runtime from scratch in C using Linux system calls, creating an isolated execution environment without relying on an existing container framework.",
    visualType: "container-arch",
    keyHighlights: [
      "Process, hostname, and filesystem isolation using Linux namespaces",
      "Low-level syscall integration: clone(), PID namespace, UTS namespace, chroot(), execve()",
      "Node.js & Express web dashboard executing commands and streaming container output to browser",
      "Tested and verified across 40+ Linux commands in isolated execution"
    ],
    technologies: ["C", "Linux", "System Calls", "Process Management", "Namespaces", "Node.js", "Express.js"],
    caseStudy: {
      problem: "Traditional containers rely on heavy daemon layers and abstractions that obscure how kernel-level process isolation, namespace scoping, and filesystem sandboxing actually function.",
      myContribution: "Sole developer. Designed and implemented the complete container runtime in C from scratch, configured namespace flags, isolated the root filesystem, and built the accompanying Node.js dashboard to interface with the C runtime.",
      architecture: [
        "Clone System Call: Spawned child processes using clone() with CLONE_NEWPID and CLONE_NEWUTS flags to decouple PID trees and hostnames from the host.",
        "Filesystem Sandboxing: Used chroot() to confine process filesystem trees to a designated root directory before invoking execve().",
        "IPC & Dashboard Bridge: Built a Node.js/Express service that receives web terminal commands, invokes the C container binary via child process execution, captures stdout/stderr streams, and displays results in the web UI."
      ],
      capabilities: "Supports 40+ standard Linux utilities with independent process tables and hostname segregation without touching the host operating system."
    },
    githubUrl: "https://github.com/ArmanSingh9/basic-container-c",
    liveUrl: null
  },
  {
    id: "templatehub",
    number: "02",
    tag: "Full-Stack Web Development • REST API",
    badge: "Full-Stack Application",
    title: "TemplateHub",
    subtitle: "Full-Stack Template Sharing Platform",
    shortDescription: "Developed a full-stack platform for uploading, discovering, rating and downloading reusable templates across multiple categories with full persistence.",
    visualType: "templatehub-flow",
    keyHighlights: [
      "End-to-end template lifecycle: upload, download, metadata management, and discovery",
      "Dynamic category filtering across Education, Business, Design, Technology, Healthcare, Legal, and Marketing",
      "Interactive community rating system, popularity ranking, and creator leaderboard",
      "RESTful API architecture handling CRUD operations backed by MongoDB persistence"
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "Node.js", "Express.js", "MongoDB", "Git", "Vercel", "Render"],
    caseStudy: {
      problem: "Creators and developers frequently lack a lightweight, dedicated hub to discover, preview, rate, and distribute specialized templates without navigating complex marketplaces.",
      myContribution: "Architected and built the full-stack web application, engineered RESTful API endpoints for template ingestion and ratings, designed MongoDB document schemas, and handled frontend state and filtering.",
      architecture: [
        "REST API Layer: Structured clean routing in Node.js/Express for template submissions, downloads, updates, and community ratings.",
        "Data Modeling & Aggregation: Designed MongoDB schemas with indexing on categories and rating metrics to power popularity sorting and leaderboard rankings.",
        "Filtering & Search: Implemented dynamic query pipelines supporting real-time category filtering (Education, Business, Design, Tech, Healthcare, Legal, Marketing)."
      ],
      capabilities: "Complete CRUD workflow with automated ranking calculations and multi-category indexing."
    },
    githubUrl: "https://github.com/ArmanSingh9/TemplateSharingPlatform",
    liveUrl: "https://the-template-hub-frontend.onrender.com/"
  },
  {
    id: "dsaverse",
    number: "03",
    tag: "Collaborative Platform • Admin Architecture & Security",
    badge: "Team Project (5 Members) — Admin Panel Lead",
    title: "DSAverse",
    subtitle: "AI-Powered DSA Learning & Visualization Platform",
    shortDescription: "Worked as part of a 5-person team on a 10-module full-stack DSA learning platform, contributing primarily as the architect and builder of the Admin Panel and security layer.",
    visualType: "dsaverse-admin",
    keyHighlights: [
      "Team Project (5 members): Led development and architecture of the complete Admin Panel",
      "Centralized content management for 22 published DSA topics, algorithms, problems, and quizzes",
      "Created dynamic CMS workflows enabling non-technical content updates without touching codebase",
      "Production security: JWT authentication, Bcrypt hashing, Google OAuth, Helmet, and rate limiting"
    ],
    technologies: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "JWT"],
    caseStudy: {
      problem: "The multi-module platform required structured administrative tooling so team members and instructors could publish, edit, and organize learning curricula and problem sets dynamically without code deploys.",
      myContribution: "Architected and built the dedicated Admin Panel from the ground up as part of the 5-person agile team. Authored administrative API endpoints, dynamic forms, and implemented security guardrails.",
      architecture: [
        "Dynamic Curriculum Management: Built admin modules to manage 22 published DSA topics, algorithms, interactive problem statements, and quizzes dynamically.",
        "User & Role Management: Structured role-based authorization to restrict curriculum mutations to verified administrators.",
        "Security Perimeter: Hardened APIs using JWT authentication, Bcrypt password encryption, Google OAuth, Helmet HTTP header protection, and Express rate limiting to prevent abuse."
      ],
      capabilities: "Decoupled learning curriculum updates from code deployments, allowing instant live updates across 22 DSA modules."
    },
    githubUrl: "https://github.com/Saikat-Hossain-4/dsaVerse",
    liveUrl: "https://dsa-verse-ten.vercel.app/"
  }
];
