
/**
 * skills.data.js
 * Portfolio Skills Data Module
 * Static source prepared for future MongoDB migration.
 */

// --------------------------------------------------
// HERO SECTION
// --------------------------------------------------

export const heroStats = [
  { label: 'Full Stack Development' },
  { label: 'Real-World Projects' },
  { label: 'Continuous Learning' },
];

export const heroQuote = 'The more you learn, the more you can create.';

// --------------------------------------------------
// SKILL CATEGORIES
// --------------------------------------------------

export const categories = [
  'All Skills',
  'Frontend',
  'Backend',
  'Database',
  'Tools & Cloud',
  'Testing & API',
  'UI & Design',
  'Other Skills',
];

// --------------------------------------------------
// TECHNICAL SKILLS
// Proficiency levels are indicative self-assessments.
// --------------------------------------------------

export const skills = [

  // FRONTEND DEVELOPMENT
  { name: 'JavaScript', subtitle: 'ES6+', category: 'Frontend', level: 90 },
  { name: 'React.js', subtitle: null, category: 'Frontend', level: 90 },
  { name: 'HTML5', subtitle: null, category: 'Frontend', level: 90 },
  { name: 'CSS3', subtitle: null, category: 'Frontend', level: 90 },
  { name: 'Redux Toolkit', subtitle: null, category: 'Frontend', level: 80 },
  { name: 'TypeScript', subtitle: null, category: 'Frontend', level: 75 },
  { name: 'Tailwind CSS', subtitle: null, category: 'Frontend', level: 85 },
  { name: 'React Router DOM', subtitle: null, category: 'Frontend', level: 85 },
  { name: 'Vite', subtitle: null, category: 'Frontend', level: 85 },
  { name: 'Framer Motion', subtitle: null, category: 'Frontend', level: 80 },
  { name: 'Swiper.js', subtitle: null, category: 'Frontend', level: 80 },
  { name: 'React Hook Form', subtitle: null, category: 'Frontend', level: 75 },
  { name: 'Responsive Web Design', subtitle: null, category: 'Frontend', level: 90 },
  { name: 'CSS Animations', subtitle: null, category: 'Frontend', level: 85 },
  { name: 'Component-Based Architecture', subtitle: null, category: 'Frontend', level: 85 },

  // BACKEND DEVELOPMENT
  { name: 'Node.js', subtitle: null, category: 'Backend', level: 85 },
  { name: 'Express.js', subtitle: null, category: 'Backend', level: 85 },
  { name: 'RESTful API Development', subtitle: null, category: 'Backend', level: 85 },
  { name: 'JWT Authentication', subtitle: null, category: 'Backend', level: 80 },
  { name: 'Role-Based Access Control', subtitle: 'RBAC', category: 'Backend', level: 80 },
  { name: 'OTP Authentication', subtitle: null, category: 'Backend', level: 75 },
  { name: 'API Integration', subtitle: null, category: 'Backend', level: 85 },
  { name: 'Axios', subtitle: null, category: 'Backend', level: 85 },

  // DATABASE MANAGEMENT
  { name: 'MongoDB', subtitle: null, category: 'Database', level: 85 },
  { name: 'Mongoose', subtitle: null, category: 'Database', level: 85 },
  { name: 'MongoDB Atlas', subtitle: null, category: 'Database', level: 80 },
  { name: 'MySQL', subtitle: 'Basic', category: 'Database', level: 60 },

  // TOOLS & CLOUD
  { name: 'Git', subtitle: null, category: 'Tools & Cloud', level: 85 },
  { name: 'GitHub', subtitle: null, category: 'Tools & Cloud', level: 85 },
  { name: 'Docker', subtitle: null, category: 'Tools & Cloud', level: 75 },
  { name: 'Docker Compose', subtitle: null, category: 'Tools & Cloud', level: 70 },
  { name: 'AWS EC2', subtitle: null, category: 'Tools & Cloud', level: 70 },
  { name: 'Vercel', subtitle: null, category: 'Tools & Cloud', level: 85 },
  { name: 'GitHub Pages', subtitle: null, category: 'Tools & Cloud', level: 85 },
  { name: 'npm', subtitle: null, category: 'Tools & Cloud', level: 85 },

  // TESTING & API
  { name: 'Postman', subtitle: null, category: 'Testing & API', level: 85 },
  { name: 'API Testing', subtitle: null, category: 'Testing & API', level: 80 },
  { name: 'Chrome DevTools', subtitle: null, category: 'Testing & API', level: 80 },
  { name: 'Debugging & Troubleshooting', subtitle: null, category: 'Testing & API', level: 85 },

  // UI & DESIGN
  { name: 'Figma', subtitle: null, category: 'UI & Design', level: 75 },
  { name: 'UI Implementation', subtitle: null, category: 'UI & Design', level: 90 },
  { name: 'UI/UX Principles', subtitle: null, category: 'UI & Design', level: 80 },

  // OTHER SKILLS
  { name: 'Python', subtitle: 'Basic', category: 'Other Skills', level: 60 },
  { name: 'Generative AI', subtitle: null, category: 'Other Skills', level: 70 },
];

// --------------------------------------------------
// DEVELOPMENT TOOLS & PLATFORMS
// --------------------------------------------------

export const tools = [
  'Visual Studio Code',
  'Git',
  'GitHub',
  'Postman',
  'Docker',
  'Docker Compose',
  'AWS EC2',
  'MongoDB Atlas',
  'MongoDB Compass',
  'Vercel',
  'GitHub Pages',
  'Figma',
  'Notion',
  'Slack',
  'Trello',
  'npm',
  'Vite',
  'Chrome DevTools',
  'React Router DOM',
  'Framer Motion',
  'Swiper.js',
  'React Hook Form',
  'Axios',
  'DaisyUI',
  'react-icons',
];

// --------------------------------------------------
// SOFT SKILLS
// --------------------------------------------------

export const softSkills = [
  'Problem Solving',
  'Analytical Thinking',
  'Communication',
  'Team Collaboration',
  'Time Management',
  'Adaptability',
  'Continuous Learning',
  'Attention to Detail',
  'Ownership & Accountability',
  'Task Prioritization',
  'Critical Thinking',
];

// --------------------------------------------------
// LEARNING APPROACH
// --------------------------------------------------

export const learningApproach = {
  items: [
    'Build practical projects to strengthen technical knowledge.',
    'Learn new technologies through hands-on implementation.',
    'Break complex problems into smaller, manageable solutions.',
    'Follow clean code principles and maintainable architecture.',
    'Explore modern development tools and industry practices.',
    'Learn through debugging, experimentation, and problem solving.',
    'Continuously improve by applying knowledge to real-world projects.',
  ],
  quote: 'A better developer, one improvement at a time.',
};

// --------------------------------------------------
// FOOTER STATISTICS
// Dynamically derived from the actual data.
// --------------------------------------------------

export const footerStats = [
  { label: 'Technical Skills', value: `${skills.length}+` },
  { label: 'Development Tools', value: `${tools.length}+` },
  { label: 'Projects Built', value: '10+' },
  { label: 'Professional Experience', value: '1+ Year' },
];

// --------------------------------------------------
// DEFAULT EXPORT
// --------------------------------------------------

export default {
  heroStats,
  heroQuote,
  categories,
  skills,
  tools,
  softSkills,
  learningApproach,
  footerStats,
};
