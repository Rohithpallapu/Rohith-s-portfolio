
export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  tools: string[];
  features: string[];
  projects: Project[];
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface Experience {
  id: number;
  title: string;
  duration: string;
  skills: string[];
}

export interface Feedback {
  id: number;
  text: string;
  author: string;
  role: string;
}
