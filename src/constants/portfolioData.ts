import { Project, Skill, ExperienceItem, Certification, Achievement, Education } from '../types';

export const PERSONAL_INFO = {
  name: 'Atharv Krushna Kumkar',
  title: 'Computer Engineering Student & MERN Stack Developer',
  university: 'Dr. D. Y. Patil Institute of Technology',
  degree: 'B.E. in Computer Engineering',
  graduationYear: '2027',
  gpa: '9.15 / 10',
  location: 'Pune, Maharashtra, India',
  email: 'atharvkumkar7273@gmail.com',
  github: 'https://github.com/atharv-7273',
  linkedin: 'https://www.linkedin.com/in/atharv-kumkar-627336290',
  twitter: 'https://leetcode.com/problemset/all-code-essentials',
  bio: 'Computer Engineering student at Dr. D. Y. Patil Institute of Technology with strong foundations in Java, JavaScript, SQL, OOP, REST APIs, and Full-Stack Development. Experienced in building scalable web applications using the MERN stack and exploring cloud technologies, data analysis, and AI-based solutions.',
  typingTitles: [
    'Computer Engineering Student',
    'MERN Stack Developer',
    'Python & Data Analysis Enthusiast',
    'Full-Stack Developer',
    '2nd Rank Web-Fusion Hackathon Winner'
  ],
  stats: [
    { label: 'Projects Built', value: '10+', suffix: 'apps' },
    { label: 'Technologies', value: '18+', suffix: 'mastered' },
    { label: 'Hackathons', value: '2nd Rank', suffix: 'Web-Fusion' },
    { label: 'Internships', value: '1', suffix: 'completed' },
    { label: 'Cumulative CGPA', value: '9.15', suffix: '/ 10' }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'e-commerce-web-app',
    title: 'E-Commerce Web Application',
    tagline: 'Full-Stack E-Commerce Engine with MERN, JWT Auth & Cloudinary',
    description: 'Developed a full-stack E-Commerce web application using the MERN Stack (MongoDB, Express.js, React.js, Node.js) with JWT auth, Cloudinary image upload, and real-time Admin Panel.',
    fullDescription: 'Developed a full-stack E-Commerce web application using the MERN Stack (MongoDB, Express.js, React.js, Node.js). Implemented user authentication using JWT, product management, shopping cart, order placement, and order tracking features. Built an Admin Panel to manage products and update order statuses in real time. Integrated MongoDB Atlas for database management, Cloudinary for image uploads, and designed a responsive user interface using Tailwind CSS and REST APIs.',
    category: 'Full Stack',
    featured: true,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'MERN Stack', 'REST API', 'JWT Auth', 'Tailwind CSS', 'JavaScript', 'Cloudinary', 'Git', 'GitHub'],
    metrics: [
      { label: 'Architecture', value: 'MERN Stack' },
      { label: 'Security', value: 'JWT Auth' },
      { label: 'Cloud Storage', value: 'Cloudinary' }
    ],
    githubUrl: 'https://github.com/atharv-7273/E-Commerce-Youtube',
    liveUrl: 'https://github.com/atharv-7273/E-Commerce-Youtube',
    architectureHighlights: [
      'JWT Authentication & Protected Routes for Users and Admins',
      'Real-time Admin Dashboard for Product & Order Status Management',
      'MongoDB Atlas Cloud Database Integration',
      'Cloudinary Dynamic Image Upload Pipeline'
    ],
    demoType: 'ecommerce'
  },
  {
    id: 'smart-farm-future',
    title: 'Smart Farm Future (Crop Recommendation)',
    tagline: 'Machine Learning Crop & Yield Recommendation System',
    description: 'Developed a machine learning-based crop recommendation system using Python, Pandas, and NumPy to analyze soil and weather datasets for agriculture.',
    fullDescription: 'Developed a machine learning-based crop recommendation system using Python, Pandas, and NumPy. Analyzed soil and weather datasets to identify suitable crops. Performed data preprocessing, feature analysis, and model evaluation. Designed a simple user-friendly interface for prediction results to solve agricultural challenges.',
    category: 'AI & ML',
    featured: true,
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=1200&q=80',
    tags: ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'Data Preprocessing', 'Model Evaluation', 'SQL', 'Git', 'GitHub'],
    metrics: [
      { label: 'Domain', value: 'Agritech AI' },
      { label: 'Core Language', value: 'Python' },
      { label: 'Data Analysis', value: 'Pandas/NumPy' }
    ],
    githubUrl: 'https://github.com/atharv-7273/crop',
    liveUrl: 'https://github.com/atharv-7273/crop',
    architectureHighlights: [
      'Data Preprocessing & Feature Engineering on Soil & Weather Datasets',
      'Machine Learning Classification Model for Optimal Crop Yield',
      'User-friendly Prediction Interface',
      'Data Analysis Pipeline using Pandas & NumPy'
    ],
    demoType: 'crop'
  },
  {
    id: 'nexus-quiz',
    title: 'Nexus Quiz Platform',
    tagline: 'Full-Stack Quiz & Testing System using MERN Stack',
    description: 'Full-stack quiz platform built using MERN stack with RESTful APIs, database operations, and high backend system performance.',
    fullDescription: 'Built full-stack application using MERN stack. Designed REST APIs and handled database operations efficiently. Deployed application locally and tested API performance, focusing on backend performance and system efficiency.',
    category: 'Full Stack',
    featured: true,
    image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=1200&q=80',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'REST API', 'JavaScript', 'Git', 'GitHub', 'Testing'],
    metrics: [
      { label: 'Backend', value: 'Express / Node' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'API Type', value: 'RESTful' }
    ],
    githubUrl: 'https://github.com/atharv-7273/nexus-quiz',
    liveUrl: 'https://github.com/atharv-7273/nexus-quiz',
    architectureHighlights: [
      'RESTful API Endpoints for Quiz Assessment & Grading',
      'MongoDB Schemas for Questions, User Attempts, and Scores',
      'Performance-Optimized Query Handling',
      'Modular Full-Stack MERN Architecture'
    ],
    demoType: 'collab'
  }
];

export const SKILLS: Skill[] = [
  // Programming Languages
  { name: 'JavaScript', category: 'Programming', level: 92, experience: '2 yrs', iconName: 'FileCode', description: 'ES6+, async/await, closures, DOM manipulation, promises, and functional programming concepts.', popularUses: ['Web Development', 'MERN Stack', 'Interactive UIs'] },
  { name: 'Java', category: 'Programming', level: 88, experience: '2 yrs', iconName: 'Code', description: 'Object-Oriented Programming (OOPs), collections framework, multi-threading, and backend algorithms.', popularUses: ['Object-Oriented Software', 'Data Structures', 'Backend Systems'] },
  { name: 'Python', category: 'Programming', level: 85, experience: '2 yrs', iconName: 'Binary', description: 'Data analysis with Pandas & NumPy, data preprocessing, machine learning model evaluation.', popularUses: ['Data Science', 'Machine Learning', 'Crop Recommendation'] },
  { name: 'C', category: 'Programming', level: 80, experience: '2 yrs', iconName: 'Cpu', description: 'Pointers, memory allocation, data structures, and fundamental computer systems concepts.', popularUses: ['Core Algorithms', 'System Fundamentals'] },
  { name: 'C++', category: 'Programming', level: 82, experience: '2 yrs', iconName: 'Terminal', description: 'Object-Oriented Programming, Standard Template Library (STL), memory management.', popularUses: ['Competitive Coding', 'Algorithm Design'] },

  // Frontend Development
  { name: 'React.js', category: 'Frontend', level: 92, experience: '2 yrs', iconName: 'Atom', description: 'Functional components, hooks, state management, SPA routing, and responsive design.', popularUses: ['Dynamic Dashboards', 'Single Page Apps', 'MERN Frontend'] },
  { name: 'HTML5', category: 'Frontend', level: 95, experience: '3 yrs', iconName: 'Layout', description: 'Semantic tags, web forms, structured document hierarchy, and accessibility standards.', popularUses: ['Web Page Structure', 'DOM Layouts'] },
  { name: 'CSS3', category: 'Frontend', level: 92, experience: '3 yrs', iconName: 'Palette', description: 'Flexbox, CSS Grid, media queries, keyframe animations, and custom styling.', popularUses: ['Responsive Layouts', 'UI Styling'] },
  { name: 'Tailwind CSS', category: 'Frontend', level: 90, experience: '2 yrs', iconName: 'Wind', description: 'Utility-first workflow, custom themes, dark mode support, and rapid UI development.', popularUses: ['Modern Web Apps', 'Clean UI Design'] },

  // Backend Development
  { name: 'Node.js', category: 'Backend', level: 90, experience: '2 yrs', iconName: 'Server', description: 'Asynchronous event loop, npm package management, file stream operations, server setup.', popularUses: ['RESTful Web Services', 'MERN Backend'] },
  { name: 'Express.js', category: 'Backend', level: 90, experience: '2 yrs', iconName: 'Cpu', description: 'Middleware integration, REST API routing, CORS handling, authentication guards.', popularUses: ['API Gateways', 'MERN Servers'] },
  { name: 'REST API Development', category: 'Backend', level: 92, experience: '2 yrs', iconName: 'Network', description: 'API contract design, HTTP verbs, JSON responses, error handling, status codes.', popularUses: ['Frontend-Backend Integration', 'Web Services'] },
  { name: 'JWT Authentication', category: 'Backend', level: 88, experience: '1.5 yrs', iconName: 'ShieldCheck', description: 'Token-based user authentication, token verification middlewares, secure authorization.', popularUses: ['User Login Systems', 'Protected Routes'] },

  // Database
  { name: 'MongoDB', category: 'Database', level: 88, experience: '2 yrs', iconName: 'Database', description: 'NoSQL document schema design, Mongoose ORM, MongoDB Atlas cloud deployment.', popularUses: ['MERN Data Stores', 'Cloud Databases'] },
  { name: 'MySQL', category: 'Database', level: 85, experience: '2 yrs', iconName: 'HardDrive', description: 'Relational database management, tables, primary/foreign keys, relational schema.', popularUses: ['Structured Storage', 'Enterprise Databases'] },
  { name: 'SQL', category: 'Database', level: 88, experience: '2 yrs', iconName: 'Table', description: 'Writing queries, JOIN operations, data aggregation, filtering, and indexing basics.', popularUses: ['Data Querying', 'Relational Operations'] },

  // Data Science & ML
  { name: 'Pandas', category: 'AI & ML', level: 82, experience: '1.5 yrs', iconName: 'Binary', description: 'DataFrames, data cleaning, filtering, transformation, and dataset aggregation.', popularUses: ['Data Analysis', 'Feature Engineering'] },
  { name: 'NumPy', category: 'AI & ML', level: 82, experience: '1.5 yrs', iconName: 'Binary', description: 'Multidimensional array operations, mathematical computations, matrix manipulation.', popularUses: ['Numerical Computing', 'Data Preprocessing'] },

  // Tools & Cloud
  { name: 'Git', category: 'Tools', level: 90, experience: '2 yrs', iconName: 'GitBranch', description: 'Branching, committing, merging, pull requests, version control workflows.', popularUses: ['Source Code Management'] },
  { name: 'GitHub', category: 'Tools', level: 92, experience: '2 yrs', iconName: 'Github', description: 'Repository hosting, GitHub Pages, code reviews, collaboration, project management.', popularUses: ['Project Hosting', 'Open Source'] },
  { name: 'Postman', category: 'Tools', level: 88, experience: '1.5 yrs', iconName: 'Send', description: 'API endpoint testing, request parameters, header management, status verification.', popularUses: ['API Testing', 'Backend Debugging'] },
  { name: 'Cloudinary', category: 'Tools', level: 85, experience: '1 yr', iconName: 'Image', description: 'Cloud image uploads, transformations, CDN asset storage, and media management.', popularUses: ['E-Commerce Product Images'] }
];

export const EDUCATION: Education = {
  degree: 'B.E. in Computer Engineering',
  institution: 'Dr. D. Y. Patil Institute of Technology',
  location: 'Pimpri, Pune, Maharashtra, India',
  period: '2023 - 2027',
  gpa: 'CGPA: 9.15 / 10',
  coursework: [
    'Object-Oriented Programming (OOPs)',
    'Data Structures & Algorithms',
    'Database Management Systems (DBMS)',
    'Operating Systems',
    'Software Engineering',
    'REST API Development',
    'Computer Networks',
    'Data Analysis & Machine Learning Basics'
  ],
  honors: [
    'Maintained 9.15 CGPA in B.E. Computer Engineering',
    '12th HSC (MSBSHSE): 78.17% (G.R.P. Sabnis, Narayangaon, Pune)',
    '10th SSC (Maharashtra Board): 94.40% (G.M.V, Otur, Pune)'
  ]
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    title: 'MERN Stack Developer Intern',
    organization: '20s Developers | IT / Computers - Software',
    location: 'Pune, Maharashtra',
    period: '05 Jan, 2026 - 10 Feb, 2026',
    type: 'Internship',
    description: [
      'Worked with technologies including Java, JavaScript, HTML, CSS, Git, and GitHub to develop and maintain web applications.',
      'Applied React.js for building responsive user interfaces while enhancing skills in creative problem solving and active learning to deliver efficient and scalable solutions.',
      'Collaborated on front-end and full-stack features, ensuring cross-browser compatibility and optimized rendering performance.'
    ],
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Git', 'GitHub', 'Java', 'MERN Stack'],
    badgeText: 'Completed Internship'
  },
  {
    id: 'exp-2',
    title: 'Web Developer Bootcamp 2025',
    organization: 'Udemy Certification',
    location: 'Self-Driven / Online',
    period: '10 Nov, 2025 - 12 Nov, 2025',
    type: 'Training',
    description: [
      'Completed a self-driven web development program using the MERN stack.',
      'Built responsive web applications, worked with APIs and databases, and gained experience with Git, GitHub, and deployment.'
    ],
    technologies: ['JavaScript', 'MERN Stack', 'MongoDB', 'Web Hosting', 'Git', 'GitHub'],
    badgeText: 'Verified Certificate'
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    title: 'Web Developer Bootcamp 2025 (MERN Stack)',
    issuingOrganization: 'Udemy',
    issueDate: 'Nov 2025',
    credentialId: 'UDEMY-MERN-2025',
    credentialUrl: 'https://udemy.com',
    skillsCovered: ['JavaScript', 'MERN Stack', 'MongoDB', 'REST APIs', 'Git', 'GitHub'],
    badgeColor: 'from-blue-600 to-cyan-500',
    logoIcon: 'Code2'
  },
  {
    id: 'cert-2',
    title: 'MERN Stack Developer Internship Certificate',
    issuingOrganization: '20s Developers',
    issueDate: 'Feb 2026',
    credentialId: '20S-DEV-INT-2026',
    credentialUrl: 'https://github.com/atharv-7273',
    skillsCovered: ['React.js', 'JavaScript', 'HTML/CSS', 'Git', 'Active Learning'],
    badgeColor: 'from-emerald-500 to-teal-700',
    logoIcon: 'Server'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: '2nd Rank - Web-Fusion College Level Hackathon',
    event: 'Web-Fusion Hackathon',
    date: '2025',
    rank: '2nd Rank Winner',
    description: 'Secured 2nd Rank in Web-Fusion College Level Hackathon for developing an innovative web-based solution.',
    impact: 'Engineered a rapid full-stack prototype demonstrating strong problem-solving and UI architecture under time constraints.',
    tags: ['Hackathon', 'Web Development', 'MERN Stack', '2nd Rank']
  },
  {
    id: 'ach-2',
    title: 'Smart India Hackathon 2025 Participant',
    event: 'Smart India Hackathon 2025',
    date: '2025',
    rank: 'Team Member',
    description: 'Participated in Smart India Hackathon 2025, collaborating with a team to design and present a technology-driven solution to a real-world problem.',
    impact: 'Contributed to design, development, and team-based engineering problem solving.',
    tags: ['SIH 2025', 'Team Collaboration', 'Real-world Systems']
  },
  {
    id: 'ach-3',
    title: 'High Academic Performance (9.15 CGPA)',
    event: 'Dr. D. Y. Patil Institute of Technology',
    date: '2023 - 2027',
    rank: 'CGPA 9.15 / 10',
    description: 'Consistently maintained high academic standing in B.E. Computer Engineering with strong scores in core CS subjects.',
    impact: 'Demonstrated academic dedication along with practical software project accomplishments.',
    tags: ['Academic Merit', 'Computer Engineering', 'Top CGPA']
  }
];

