
import { Service, Experience, Feedback, Project } from './types';
import ProjectWebDesign from './assets/project-web-design.jpg';
import ProjectUiUx from './assets/project-ui-ux.jpg';
import ProjectMotion from './assets/project-motion.jpg';
import ProjectPrompt from './assets/project-prompt.jpg';

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Building (AI-Powered)',
    shortDesc: 'Web design & development in minutes using cutting-edge AI orchestration.',
    longDesc: 'I build fast, modern, and highly responsive web systems leveraging the latest in AI-assisted development. By combining design intuition with computational speed, I deliver production-ready platforms in record time.',
    tools: ['Antigravity', 'Claude Code', 'Next.js', 'Tailwind CSS'],
    features: ['Instant Prototyping', 'Responsive Design', 'SEO Optimized', 'Scalable Architecture'],
    projects: [
      { id: 1, title: 'AI SaaS Platform', category: 'Web App', image: 'https://picsum.photos/seed/web1/800/600' },
      { id: 2, title: 'Fintech Dashboard', category: 'UI/UX', image: 'https://picsum.photos/seed/web2/800/600' }
    ]
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    shortDesc: 'Creator-focused edits for ads, reels, and high-impact social content.',
    longDesc: 'From product commercials to viral YouTube content, my editing focus is on clarity, rhythm, and visual punch. I emphasize motion graphics and color grading to ensure every frame tells a story.',
    tools: ['DaVinci Resolve', 'Motion Graphics', 'Color Grading'],
    features: ['High-Energy Cuts', 'Social Media Optimized', 'Dynamic Captions', 'Cinematic Grading'],
    projects: [
      { id: 3, title: 'Commercial Ad', category: 'Video', image: 'https://picsum.photos/seed/vid1/800/600' },
      { id: 4, title: 'Documentary Short', category: 'Video', image: 'https://picsum.photos/seed/vid2/800/600' }
    ]
  },
  {
    id: 'ai-solutions',
    title: 'Prompt Engineering & AI Solutions',
    shortDesc: 'Custom AI agents and business automation workflows.',
    longDesc: 'I bridge the gap between AI potential and business reality. By creating custom prompts and automated agentic workflows, I help small to medium businesses integrate AI into their daily operations seamlessly.',
    tools: ['Claude AI', 'GPT-4', 'Gemini AI', 'Google Flow'],
    features: ['Agentic Workflows', 'Prompt Optimization', 'Custom GPTs', 'Process Automation'],
    projects: [
      { id: 5, title: 'Support Automation', category: 'AI', image: 'https://picsum.photos/seed/ai1/800/600' },
      { id: 6, title: 'Content Engine', category: 'AI', image: 'https://picsum.photos/seed/ai2/800/600' }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    title: 'Video Editor',
    duration: '1 Year',
    skills: ['Motion Graphics', 'Color Grading', 'DaVinci Resolve Studio']
  },
  {
    id: 2,
    title: 'Web Apps & Branding',
    duration: '1.5 Years',
    skills: ['AI-assisted development', 'Modern UI systems', 'Fast builds']
  },
  {
    id: 3,
    title: 'Prompt Engineer',
    duration: '1 Year',
    skills: ['AI systems', 'Workflow automation', 'Tool & agent creation']
  }
];

export const FEEDBACKS: Feedback[] = [
  {
    id: 1,
    text: "I just wanted to share a quick note and let you know that you guys do a really good job.",
    author: "Rohan Sing",
    role: "Project Manager, Airflow Tech Inc"
  },
  {
    id: 2,
    text: "The speed of delivery for our web app was unheard of. Truly ahead of the curve.",
    author: "Jessica Chen",
    role: "CEO, NexaStream"
  },
  {
    id: 3,
    text: "The AI automation Rohith built saved us 20 hours a week on customer sorting.",
    author: "David Miller",
    role: "Ops Lead, GrowthScale"
  },
  {
    id: 4,
    text: "Incredible eye for detail in video editing. Our social engagement doubled.",
    author: "Sarah Jones",
    role: "Marketing Director, VibeBox"
  }
];

export const PROJECTS: Project[] = [
  { id: 101, title: 'Minimalist Agency Website', category: 'Web Design', image: ProjectWebDesign },
  { id: 102, title: 'SaaS Dashboard Design', category: 'UI/UX', image: ProjectUiUx },
  { id: 103, title: 'Commercial Brand Video', category: 'Motion Graphics', image: ProjectMotion },
  { id: 104, title: 'AI Content Generator', category: 'Prompt Engineering', image: ProjectPrompt }
];
