// ============================================================================
// resumeData.js
// Single source of truth. Every value here is extracted directly from
// Gowtham B's resume — nothing invented. Placeholders are explicitly marked.
// ============================================================================

export const profile = {
  name: 'Gowtham B',
  title: 'Data Analyst',
  location: 'Bengaluru, India',
  email: 'gouthambraj66@gmail.com',
  phone: '8792179383',
  linkedin: 'https://linkedin.com/in/gowtham-b-raj-93736a352',
  linkedinLabel: 'linkedin.com/in/gowtham-b-raj-93736a352',
  github: 'https://github.com/gouthambraj66-dotcom/ipl-project-.git',
  githubLabel: 'github.com/gouthambraj66-dotcom',
  resumeFile: '/assets/resume/resume.pdf',
  photo: '/assets/images/profile.jpg',
  dob: 'April 25, 2003',
  languages: ['Kannada', 'English', 'Hindi', 'Telugu'],
  interests: ['Learning New Technology', 'Travelling'],
};

// Short line used for the hero typewriter effect.
export const typewriterRoles = [
  'Data Analyst',
  'SQL & Power BI Specialist',
  'Python for Data Analysis',
  'Dashboard Storyteller',
];

export const heroIntro =
  "I turn raw, messy data into dashboards and reports people can actually act on — using SQL, Power BI and Python.";

export const about = {
  summary:
    "I'm a Bengaluru-based Data Analyst who enjoys the full journey from a messy spreadsheet to a decision-ready dashboard. My toolkit centers on SQL (MySQL, SQL Server, PostgreSQL), Power BI with DAX, and Python (Pandas, NumPy, Matplotlib) — and I use it to clean, model, visualize and report on data that drives real decisions.",
  objective:
    "My objective is to grow as a data professional by working on problems where data cleaning, exploratory analysis and clear visual storytelling genuinely change how a team makes decisions — while continuing to sharpen my SQL, Power BI and Python skills on real, messy datasets.",
  personal:
    "Outside of dashboards and queries, I like picking up new technology and travelling. I'm fluent in Kannada, English, Hindi and Telugu, which helps me work comfortably across teams.",
  stats: [
    { label: 'Core Tools', value: '3', suffix: '+', caption: 'SQL · Power BI · Python' },
    { label: 'Projects Shipped', value: '2', suffix: '', caption: 'End-to-end builds' },
    { label: 'Internships', value: '2', suffix: '', caption: 'Analytics & DB management' },
    { label: 'Certifications', value: '2', suffix: '', caption: 'Incl. a published paper' },
  ],
};

// Skills are grouped to match a Data Analyst's real stack rather than a
// generic web-dev template (no Frontend/Backend/Testing in the source resume).
export const skillGroups = [
  {
    id: 'programming',
    title: 'Programming & Analysis',
    icon: 'code',
    skills: [
      { name: 'Python', level: 80 },
      { name: 'Pandas', level: 78 },
      { name: 'NumPy', level: 72 },
      { name: 'Matplotlib', level: 70 },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    skills: [
      { name: 'SQL Server', level: 85 },
      { name: 'MySQL', level: 82 },
      { name: 'PostgreSQL', level: 70 },
      { name: 'CRUD Operations', level: 80 },
    ],
  },
  {
    id: 'bi',
    title: 'BI & Visualization',
    icon: 'chart',
    skills: [
      { name: 'Power BI', level: 88 },
      { name: 'DAX', level: 80 },
      { name: 'Microsoft Excel', level: 85 },
      { name: 'Power Query', level: 75 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'tools',
    skills: [
      { name: 'SSMS', level: 82 },
      { name: 'Jupyter Notebook', level: 78 },
      { name: 'Google Colab', level: 75 },
      { name: 'Git / GitHub', level: 65 },
      { name: 'VS Code', level: 80 },
    ],
  },
  {
    id: 'other',
    title: 'Core Competencies',
    icon: 'spark',
    skills: [
      { name: 'Data Cleaning & Transformation', level: 85 },
      { name: 'Exploratory Data Analysis', level: 82 },
      { name: 'Forecasting & Reporting', level: 74 },
      { name: 'Database Management', level: 80 },
    ],
  },
];

export const softSkills = [
  'Analytical Thinking',
  'Problem Solving',
  'Communication Skills',
  'Team Collaboration',
  'Time Management',
  'Attention to Detail',
  'Adaptability',
  'Quick Learner',
];

// Experience timeline — resume does not list explicit dates for these roles,
// so none are invented. Ordered as presented in the resume.
export const experience = [
  {
    id: 'exp-1',
    role: 'Data Analyst',
    org: 'Hourly Recruit',
    type: 'Full-time',
    points: [
      'Analyzed business data and generated reports using SQL and Power BI to support decision-making.',
      'Built interactive dashboards and visualizations to track key performance metrics.',
      'Performed data cleaning, validation, and transformation to ensure data accuracy.',
      'Collaborated with cross-functional teams to identify trends and provide actionable insights.',
    ],
    tech: ['SQL', 'Power BI', 'Excel'],
  },
  {
    id: 'exp-2',
    role: 'Data Analytics Intern',
    org: 'iTECH Analytic Solutions',
    type: 'Internship',
    points: ['Contributed to data analytics initiatives as part of the internship program.'],
    tech: ['SQL', 'Data Analysis'],
  },
  {
    id: 'exp-3',
    role: 'Database Management Intern',
    org: 'Azuka Tech',
    type: 'Internship',
    points: ['Supported database management responsibilities as part of the internship program.'],
    tech: ['SQL', 'Database Management'],
  },
];

export const education = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Engineering',
    institute: 'Presidency University, Bengaluru',
    year: '2025',
    score: 'CGPA: 6.5',
  },
  {
    id: 'edu-2',
    degree: 'Pre-University Course',
    institute: 'Vidyanidhi Independent PU College',
    year: '2020',
    score: 'Percentage: 64.5%',
  },
  {
    id: 'edu-3',
    degree: 'SSLC',
    institute: 'Carmel Joythi High School',
    year: '2018',
    score: 'Percentage: 69.9%',
  },
];

export const projects = [
  {
    id: 'proj-ipl',
    title: 'IPL Cricket Analysis Dashboard',
    tech: ['SQL Server', 'Power BI', 'Python'],
    description:
      'An interactive dashboard analyzing IPL match and player statistics — from raw match data to a decision-ready Power BI report.',
    features: [
      'Built an interactive dashboard to analyze IPL match and player statistics.',
      'Wrote advanced SQL queries and created Power BI dashboards with DAX measures.',
      'Performed data cleaning, analysis, and visualization using Python.',
    ],
    images: [
      '/assets/images/ipl-dashboard-1.jpg',
      '/assets/images/ipl-dashboard-2.jpg',
      '/assets/images/ipl-dashboard-3.jpg',
    ],
    github: 'https://github.com/gouthambraj66-dotcom/ipl-project-.git',
    demo: null,
  },
  {
    id: 'proj-counterx',
    title: 'Counter X Management System',
    tech: ['Python', 'SQL'],
    description:
      'A database-driven application for managing counter transactions, built around clean CRUD operations and reliable reporting.',
    features: [
      'Developed a database-driven application for managing counter transactions.',
      'Implemented CRUD operations and generated sales and transaction reports.',
      'Improved reporting accuracy through data validation and automation.',
    ],
    images: [],
    github: null,
    demo: null,
  },
];

export const certifications = [
  {
    id: 'cert-1',
    title: 'TATA Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'TATA (via Forage)',
  },
  {
    id: 'cert-2',
    title: 'Create a Visually Programmable PLC Controller Using WiFi Automation I/O Profile',
    issuer: 'Published in IJSREM Journal',
  },
];

export const achievements = [
  {
    id: 'ach-1',
    title: 'Published Research Paper',
    description:
      '"Create a Visually Programmable PLC Controller Using WiFi Automation I/O Profile" — published in the IJSREM Journal.',
    icon: 'paper',
  },
  {
    id: 'ach-2',
    title: 'Industry-Recognized Certification',
    description:
      'Completed the TATA "Data Visualisation: Empowering Business with Effective Insights" program.',
    icon: 'badge',
  },
  {
    id: 'ach-3',
    title: 'Two Analytics Internships',
    description:
      'Gained hands-on experience as a Data Analytics Intern at iTECH Analytic Solutions and a Database Management Intern at Azuka Tech.',
    icon: 'briefcase',
  },
  {
    id: 'ach-4',
    title: 'Shipped an End-to-End BI Project',
    description:
      'Designed and built the IPL Cricket Analysis Dashboard — from SQL data modeling to a published Power BI report.',
    icon: 'trophy',
  },
];

export const socials = [
  { id: 'email', label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
  { id: 'phone', label: 'Phone', href: `tel:+91${profile.phone}`, icon: 'phone' },
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
  { id: 'github', label: 'GitHub', href: profile.github, icon: 'github' },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
