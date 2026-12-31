export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  githubRepos: string;
  resumeUrl: string;
  profileImage: string;
  availability: string;
  showPhone: boolean;
}

export interface Skill {
  name: string;
  icon: string;
  category: string;
}

export interface SkillsCategory {
  programming: Skill[];
  web: Skill[];
  aiMl: Skill[];
  mlLibraries: Skill[];
  backend: Skill[];
  databases: Skill[];
  tools: Skill[];
  exploring: string[];
}

export interface Project {
  id: string;
  name: string;
  category: string;
  role: string;
  description: string;
  features: string[];
  technologies: string[];
  github: string;
  liveDemo: string;
  thumbnail: string;
  status: "completed" | "in-development" | "planned";
  contribution: string;
}

export interface Education {
  degree: string;
  institution: string;
  university?: string;
  board?: string;
  location?: string;
  duration?: string;
  currentYear?: string;
  cgpa?: string;
  percentage?: string;
  passingYear?: string;
  status?: string;
  icon: string;
}

export interface Experience {
  title: string;
  duration: string;
  type: string;
  responsibilities: string[];
}

export interface Hackathon {
  name: string;
  year: string;
  type: "participation" | "winner" | "finalist";
}

export interface TechnicalEvent {
  name: string;
  status: "participated" | "registered" | "winner";
}

export interface TeamInfo {
  name: string;
  structure: Array<{ role: string; count: number }>;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  verificationUrl: string;
  image: string;
}

export interface Achievement {
  text: string;
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface CTAButton {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "outline" | "ghost";
  download?: boolean;
  external?: boolean;
}

export interface Theme {
  mode: "light" | "dark";
  toggle: () => void;
}

export interface ViewportSize {
  width: number;
  height: number;
}

export interface ScrollPosition {
  x: number;
  y: number;
}

export interface AnimationConfig {
  duration: number;
  delay: number;
  ease: string;
}

export interface ParticleConfig {
  particles: {
    number: { value: number; density: { enable: boolean; value_area: number } };
    color: { value: string };
    shape: { type: string };
    opacity: { value: number; random: boolean };
    size: { value: number; random: boolean };
    line_linked: { enable: boolean; distance: number; color: string; opacity: number; width: number };
    move: { enable: boolean; speed: number; direction: string; random: boolean; straight: boolean; out_mode: string; bounce: boolean };
  };
  interactivity: {
    detect_on: string;
    events: { onhover: { enable: boolean; mode: string }; onclick: { enable: boolean; mode: string }; resize: boolean };
    modes: { grab: { distance: number; line_linked: { opacity: number } }; bubble: { distance: number; size: number; duration: number; opacity: number; speed: number }; repulse: { distance: number; duration: number }; push: { particles_nb: number }; remove: { particles_nb: number } };
  };
  retina_detect: boolean;
}