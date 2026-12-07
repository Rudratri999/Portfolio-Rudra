// ─────────────────────────────────────────────────────────────
//  All portfolio content lives in this one file.
//  Edit the values below and the site updates — no component
//  changes needed. Source of truth: Trivedi Rudra's resume.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Trivedi Rudra',
  role: 'Full Stack Web Developer',
  location: 'Bhavnagar, Gujarat',
  intro:
    'I build full-stack web applications with Python, FastAPI, React and PostgreSQL — from REST APIs, authentication and database design to the interfaces people use.',
  // File placed in /public. Set to '' to hide the resume button.
  resumeFile: `${import.meta.env.BASE_URL}Trivedi-Rudra-Resume.pdf`,
  languages: ['English', 'Hindi', 'Gujarati'],
  // Short facts shown under the hero intro.
  facts: [
    { label: 'Experience', value: '2 full-stack internships' },
    { label: 'Degree', value: 'B.E. Information Technology, 8.27 CGPA' },
    { label: 'Based in', value: 'Bhavnagar, Gujarat' },
  ],
}

export const contact = {
  email: 'rktrivedi500@gmail.com',
  phone: '+91 76000 86990',
  phoneHref: 'tel:+917600086990',
}

// Add or remove links freely; `label` is shown, `href` is opened.
export const socials = [
  { label: 'LinkedIn', handle: 'trivedi-rudra', href: 'https://www.linkedin.com/in/trivedi-rudra/' },
  { label: 'GitHub', handle: 'Rudratri999', href: 'https://github.com/Rudratri999' },
]

// Newest first.
export const experience = [
  {
    company: 'Fxis.ai',
    title: 'Full Stack Web Developer Intern',
    period: '01 Jul 2026 – Present',
    isCurrent: true,
    points: [
      'Strengthened full-stack development skills through hands-on work with Python, FastAPI, React.js, PostgreSQL, Redis and REST APIs.',
      'Developed and practised end-to-end frontend-to-backend integration, authentication, database operations, API validation and error handling.',
      'Built a production-style Expense Tracker and worked on TeamFlow, applying JWT authentication, SQLAlchemy, Alembic, Docker, caching and background tasks.',
    ],
    stack: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    company: 'DATASOFT',
    title: 'Full Stack Web Developer Intern',
    period: '10 Jan 2026 – 10 Apr 2026',
    points: [
      'Developed a full-stack Recruiting Agency web application using React.js, Node.js and Express.js, following MVC architecture and component-based design.',
      'Engineered and consumed RESTful APIs for user authentication, job postings and candidate management, improving data handling efficiency and scalability.',
      'Designed and managed a MongoDB database with optimised schemas and CRUD operations for efficient storage and retrieval.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
]

// `links` is optional: add { label: 'Source', href: 'https://github.com/...' }
// or { label: 'Live demo', href: '...' } and a link appears on the card.
export const projects = [
  {
    name: 'TeamFlow',
    path: '/projects/teamflow',
    summary: 'Team and project management',
    description:
      'A full-stack application for managing organisations, members, roles, projects and tasks. Responsive frontend interfaces and backend REST APIs with JWT authentication and role-based access control, plus Redis caching, WebSocket-based real-time communication and database migrations.',
    features: ['Role-based access control', 'Real-time updates over WebSockets', 'Redis caching', 'Alembic migrations'],
    stack: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'JWT', 'Redis', 'Docker'],
    // Drawn as the architecture diagram on the card.
    layers: [
      {
        name: 'Frontend',
        title: 'Client application',
        type: 'frontend',
        items: ['React', 'User Interface', 'API Integration'],
        connectionToNext: 'HTTP/REST  ·  WebSocket',
      },
      {
        name: 'Backend & API',
        title: 'FastAPI service',
        type: 'backend',
        items: [
          'FastAPI',
          'REST APIs',
          'JWT Authentication',
          'Role-Based Access Control (RBAC)',
          'WebSockets',
        ],
        connectionToNext: 'Database queries  ·  Cache operations',
      },
      {
        name: 'Database & Caching',
        title: 'Persistence & cache',
        type: 'database',
        items: [
          'PostgreSQL',
          'SQLAlchemy ORM',
          'Alembic Migrations',
          'Redis Cache',
        ],
        connectionToNext: 'Containerized deployment',
      },
      {
        name: 'Infrastructure',
        title: 'Runtime environment',
        type: 'infrastructure',
        items: ['Docker', 'Containerized Environment'],
      },
    ],
    links: [],
  },
  {
    name: 'Expense Tracker',
    path: '/projects/expense-tracker',
    summary: 'Personal finance management',
    description:
      'A full-stack application that lets users securely manage income and expenses, organise transactions by category and perform complete CRUD operations — with user authentication, RESTful API integration, database management and a central dashboard for tracking financial activity.',
    features: ['Secure user authentication', 'Category-based transactions', 'Full CRUD over REST', 'Central dashboard'],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'Docker'],
    layers: [
      {
        name: 'Frontend',
        title: 'Financial dashboard',
        type: 'frontend',
        items: ['React', 'User Interface', 'Financial Dashboard', 'API Integration'],
        connectionToNext: 'HTTP/REST',
      },
      {
        name: 'Backend & API',
        title: 'FastAPI service',
        type: 'backend',
        items: ['FastAPI', 'JWT Authentication', 'REST APIs', 'CRUD Operations'],
        connectionToNext: 'Database operations',
      },
      {
        name: 'Database',
        title: 'Relational data',
        type: 'database',
        items: ['PostgreSQL', 'SQLAlchemy ORM'],
        connectionToNext: 'Containerized deployment',
      },
      {
        name: 'Infrastructure',
        title: 'Runtime environment',
        type: 'infrastructure',
        items: ['Docker', 'Containerized Environment'],
      },
    ],
    links: [],
  },
]

export const skills = [
  { group: 'Languages & frameworks', items: ['Python', 'FastAPI', 'React.js', 'JavaScript', 'TypeScript'] },
  { group: 'Data', items: ['PostgreSQL', 'SQLAlchemy', 'Redis'] },
  { group: 'Tools', items: ['Docker', 'Git / GitHub', 'VS Code', 'AWS', 'Basic CI/CD'] },
  { group: 'Working style', items: ['Problem solving', 'Team management', 'Leadership'] },
]

export const education = {
  school: 'Gujarat Technological University',
  college: 'GEC Bhavnagar, Gujarat',
  degree: 'Bachelor of Engineering in Information Technology',
  period: 'Sep 2022 – Jun 2026',
  grade: '8.27 CGPA',
  coursework: [
    'Data Structures',
    'Object Oriented Programming',
    'DBMS',
    'Analysis & Design of Algorithms',
    'Software Project Management',
    'Computer Networks',
    'Cryptography & Network Security',
    'Artificial Intelligence',
  ],
}

// Sidebar / navigation. `id` must match a section id on the page.
export const sections = [
  { id: 'about', label: 'About', method: 'GET', path: '/about' },
  { id: 'experience', label: 'Experience', method: 'GET', path: '/experience' },
  { id: 'projects', label: 'Projects', method: 'GET', path: '/projects' },
  { id: 'skills', label: 'Skills', method: 'GET', path: '/skills' },
  { id: 'education', label: 'Education', method: 'GET', path: '/education' },
  { id: 'contact', label: 'Contact', method: 'POST', path: '/contact' },
]
