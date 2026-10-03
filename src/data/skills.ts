export interface Skill {
  id ?: string
  name : string
  category : 'frontend' | 'stateAndLogic' | 'backend' | 'toolsAndWorkflow' 
  level ?: string // Advanced ot Expert
}

export const SKILLS_DATA: Skill[] = [
  // Front-End
  { name: 'React.js', category: 'frontend', level: 'Advanced' },
  { name: 'Next.js (App Router)', category: 'frontend', level: 'Advanced' },
  { name: 'TypeScript', category: 'frontend', level: 'Advanced' },
  { name: 'Tailwind CSS', category: 'frontend', level: 'Expert' },
  { name: 'BootStrap', category: 'frontend', level: 'Advanced' },
  { name: 'Shadcn UI', category: 'frontend', level: 'Advanced' },
  { name: 'HTML5 / CSS3 / JavaScript (ES6+)', category: 'frontend', level: 'Expert' },
  { name: 'Responsive Designe', category: 'frontend', level: 'Advanced' },

  // State & Logic
  { name: 'Redux Toolkit', category: 'stateAndLogic', level: 'Advanced' },
  { name: 'RESTful APIs Integration', category: 'stateAndLogic', level: 'Advanced' },
  { name: 'WebSocket (Real-time)', category: 'stateAndLogic', level: 'Intermediate' },
  { name: 'i18n & RTL/LTR Architecture', category: 'stateAndLogic', level: 'Expert' },

  // Backend & Databases
  { name: 'Next.js Route Handlers', category: 'backend', level: 'Advanced' },
  { name: 'PostgreSQL', category: 'backend', level: 'Intermediate' },
  { name: 'Prisma ORM', category: 'backend', level: 'Intermediate' },

  // Tools & Ecosystem
  { name: 'Git & GitHub', category: 'toolsAndWorkflow', level: 'Advanced' },
  { name: 'Figma (UI/UX & Design)', category: 'toolsAndWorkflow', level: 'Advanced' },
  { name: 'Postman (API Testing)', category: 'toolsAndWorkflow', level: 'Advanced' },
  { name: 'Vercel Deployment', category: 'toolsAndWorkflow', level: 'Advanced' },
  { name: 'VS Code & Web Dev Tools', category: 'toolsAndWorkflow', level: 'Expert' },
];