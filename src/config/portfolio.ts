export const personalInfo = {
  name: "Devendra Kumar",
  title: "AI/ML Developer | Aspiring Machine Learning Engineer",
  email: "devendraraj1056@gmail.com",
  phone: "+91 9759758974",
  location: "Uttar Pradesh, India",
  github: "https://github.com/devendrarajput8",
  linkedin: "https://www.linkedin.com/in/devendra-kumar-240aa2382/",
  githubRepos: "https://github.com/devendrarajput8?tab=repositories",
  resumeUrl: "/resume.pdf",
  profileImage: "/devendra-profile.jpg",
  availability: "Open to internships, collaborations and opportunities",
  showPhone: true,
};

export const introduction = `I am a passionate Artificial Intelligence and Machine Learning student with a strong interest in building intelligent, data-driven solutions to real-world problems. I enjoy developing machine learning models, AI-powered applications and scalable backend systems. My goal is to become a skilled Machine Learning Engineer and contribute to innovative technologies that create meaningful impact.`;

export const animatedTitles = [
  "Machine Learning Engineer",
  "AI Developer",
  "Python Developer",
  "AI/ML Enthusiast",
  "Problem Solver",
  "Hackathon Enthusiast",
];

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

export interface CTAButton {
  label: string;
  href: string;
  variant: ButtonVariant;
  download?: boolean;
  external?: boolean;
}

export const ctaButtons: CTAButton[] = [
  { label: "Explore My Projects", href: "#projects", variant: "primary" },
  { label: "Download Resume", href: "/resume.pdf", variant: "secondary", download: true },
  { label: "Contact Me", href: "#contact", variant: "outline" },
  { label: "View GitHub", href: "https://github.com/devendrarajput8", variant: "ghost", external: true },
];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/devendrarajput8", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/devendra-kumar-240aa2382/", icon: "linkedin" },
  { name: "Email", url: "mailto:devendraraj1056@gmail.com", icon: "mail" },
];

export const aboutInfo = {
  description: `My name is Devendra Kumar, and I am currently pursuing a Bachelor of Technology in Artificial Intelligence and Machine Learning at Ajay Kumar Garg Engineering College, Ghaziabad, Uttar Pradesh, India.

I am passionate about Artificial Intelligence, Machine Learning, Data Science and emerging technologies. I enjoy working with real-world datasets, performing data analysis, developing predictive models and integrating machine learning solutions into practical applications.

My experience includes working on healthcare AI systems, anomaly detection, demand forecasting, intelligent workforce allocation and recommendation systems.

I actively participate in hackathons and collaborative technical projects to improve my problem-solving, teamwork and software development skills.

My long-term goal is to become a proficient Machine Learning Engineer with expertise in Deep Learning, Generative AI, Agentic AI and production-ready AI systems.`,
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Agentic AI",
    "Data Science",
    "Backend Development",
    "AI Automation",
    "Model Deployment",
    "Research and Innovation",
  ],
};

export const education = [
  {
    degree: "Bachelor of Technology — Artificial Intelligence and Machine Learning",
    institution: "Ajay Kumar Garg Engineering College (AKGEC)",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    location: "Ghaziabad, Uttar Pradesh, India",
    duration: "2025–2029",
    currentYear: "Second Year",
    cgpa: "8.0/10",
    status: "Currently Pursuing",
    icon: "graduation-cap",
  },
  {
    degree: "Intermediate — Class XII",
    institution: "T D B S V M Inter College",
    board: "Uttar Pradesh Board",
    passingYear: "2025",
    percentage: "87.4%",
    icon: "award",
  },
  {
    degree: "High School — Class X",
    institution: "T D B S V M Inter College",
    board: "Uttar Pradesh Board",
    passingYear: "2023",
    percentage: "79.6%",
    icon: "school",
  },
];

export const skills = {
  programming: [
    { name: "Python", icon: "python", category: "Programming" },
    { name: "C", icon: "c", category: "Programming" },
  ],
  web: [
    { name: "HTML", icon: "html", category: "Web" },
    { name: "CSS", icon: "css", category: "Web" },
  ],
  aiMl: [
    { name: "Supervised Learning", icon: "brain", category: "AI/ML" },
    { name: "Unsupervised Learning", icon: "brain", category: "AI/ML" },
    { name: "Regression", icon: "trending-up", category: "AI/ML" },
    { name: "Classification", icon: "git-branch", category: "AI/ML" },
    { name: "Decision Trees", icon: "git-fork", category: "AI/ML" },
    { name: "Random Forest", icon: "tree-pine", category: "AI/ML" },
    { name: "Logistic Regression", icon: "function-square", category: "AI/ML" },
    { name: "Anomaly Detection", icon: "alert-triangle", category: "AI/ML" },
    { name: "Feature Engineering", icon: "cog", category: "AI/ML" },
    { name: "Exploratory Data Analysis", icon: "bar-chart", category: "AI/ML" },
    { name: "Data Preprocessing", icon: "filter", category: "AI/ML" },
    { name: "Model Evaluation", icon: "check-circle", category: "AI/ML" },
    { name: "Machine Learning Pipelines", icon: "git-merge", category: "AI/ML" },
  ],
  mlLibraries: [
    { name: "NumPy", icon: "numpy", category: "ML Libraries" },
    { name: "Pandas", icon: "pandas", category: "ML Libraries" },
    { name: "Scikit-learn", icon: "sklearn", category: "ML Libraries" },
    { name: "Matplotlib", icon: "matplotlib", category: "ML Libraries" },
    { name: "Seaborn", icon: "seaborn", category: "ML Libraries" },
    { name: "PyTorch", icon: "pytorch", category: "ML Libraries" },
    { name: "Librosa", icon: "music", category: "ML Libraries" },
    { name: "Joblib", icon: "package", category: "ML Libraries" },
  ],
  backend: [
    { name: "FastAPI", icon: "fastapi", category: "Backend" },
    { name: "REST APIs", icon: "server", category: "Backend" },
    { name: "Uvicorn", icon: "terminal", category: "Backend" },
    { name: "ML Model Integration", icon: "cpu", category: "Backend" },
  ],
  databases: [
    { name: "PostgreSQL", icon: "postgresql", category: "Database" },
    { name: "pgAdmin", icon: "monitor", category: "Database" },
    { name: "SQL", icon: "database", category: "Database" },
  ],
  tools: [
    { name: "Git", icon: "git", category: "Tools" },
    { name: "GitHub", icon: "github", category: "Tools" },
    { name: "VS Code", icon: "vscode", category: "Tools" },
    { name: "Google Colab", icon: "cloud", category: "Tools" },
    { name: "Jupyter Notebook", icon: "jupyter", category: "Tools" },
    { name: "Docker", icon: "docker", category: "Tools" },
    { name: "Kaggle", icon: "kaggle", category: "Tools" },
  ],
  exploring: [
    "Deep Learning",
    "Neural Networks",
    "Generative AI",
    "Large Language Models",
    "Agentic AI",
    "Multi-Agent Systems",
    "MLOps",
    "Cloud Computing",
  ],
};

export const projects = [
  {
    id: "medibridge-ai",
    name: "MediBridge AI",
    category: "Healthcare | Artificial Intelligence | Multi-Agent System",
    role: "AI/ML Developer",
    description: `MediBridge AI is a healthcare-focused multi-agent artificial intelligence system designed to support intelligent healthcare-related workflows. The project explores the use of specialised AI agents to process information, coordinate tasks and generate useful responses.`,
    features: [
      "Multi-agent AI architecture",
      "AI-powered healthcare assistance",
      "Intelligent information processing",
      "Modular agent workflows",
      "API-based system integration",
    ],
    technologies: ["Python", "FastAPI", "OpenAI API", "Agentic AI", "AI Pipelines"],
    github: "",
    liveDemo: "",
    thumbnail: "/images/projects/medibridge-thumb.svg",
    status: "completed" as const,
    contribution: "Full-stack AI/ML development including multi-agent architecture design and API integration",
  },
  {
    id: "silent-symptom-diary",
    name: "Silent Symptom Diary",
    category: "Healthcare | Machine Learning | Anomaly Detection",
    role: "AI/ML Developer",
    description: `Silent Symptom Diary is an AI-powered remote monitoring system designed to track daily symptom variations in neurological patients through voice patterns, typing behaviour and smartphone motion data.

The system uses machine learning to identify unusual behavioural changes, establish patient-specific baselines and generate symptom trends that may support healthcare professionals.`,
    features: [
      "Voice-based speech and pause analysis",
      "Typing speed and keystroke monitoring",
      "Motion-based tremor pattern analysis",
      "Patient-specific baseline comparison",
      "Machine learning-based anomaly detection",
      "Symptom trend visualisation",
    ],
    technologies: ["Python", "NumPy", "Pandas", "Scikit-learn", "Isolation Forest", "Librosa", "FastAPI"],
    github: "https://github.com/devendrarajput8/silent_symptom_diary-ml-work",
    liveDemo: "",
    thumbnail: "/images/projects/silent-symptom-thumb.svg",
    status: "completed" as const,
    contribution: "Complete ML pipeline development including anomaly detection models, feature engineering, and FastAPI deployment",
  },
  {
    id: "cooperative-gig-services",
    name: "Cooperative Gig Services",
    category: "Machine Learning | Workforce Management | Predictive Analytics",
    role: "AI/ML Developer",
    description: `An intelligent cooperative gig services platform designed to improve workforce allocation, predict service demand and connect users with suitable service workers through data-driven decision-making.`,
    features: [
      "Machine learning-based demand forecasting",
      "Intelligent worker ranking",
      "Workforce allocation",
      "User and worker authentication",
      "Nearby service requests",
      "Database-driven service management",
      "Machine learning API integration",
    ],
    technologies: ["Python", "Scikit-learn", "FastAPI", "Joblib", "PostgreSQL", "pgAdmin", "React.js", "Node.js"],
    github: "https://github.com/devendrarajput8/SIH-Project",
    liveDemo: "https://sih-project-rouge-eight.vercel.app/",
    thumbnail: "/images/projects/gig-services-thumb.svg",
    status: "completed" as const,
    contribution: "My primary contribution is machine learning model development and API integration within the full-stack system.",
  },
  {
    id: "movie-recommendation",
    name: "Movie Recommendation System",
    category: "Machine Learning | Recommendation System",
    role: "AI/ML Developer",
    description: `A machine learning-based movie recommendation system designed to recommend relevant movies based on similarities and movie-related information.

The project combines machine learning techniques, movie metadata and an interactive user interface to provide an engaging movie discovery experience.`,
    features: [
      "Personalised movie recommendations",
      "Movie similarity analysis",
      "Movie metadata integration",
      "Movie poster and information API integration",
      "Interactive movie search",
      "ML model deployment",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "FastAPI", "Streamlit"],
    github: "https://github.com/devendrarajput8/movies-recommendation-system",
    liveDemo: "https://movies-recommendation-system-emgt94ykagj7hgmiwqstyx.streamlit.app/",
    thumbnail: "/images/projects/movie-rec-thumb.svg",
    status: "in-development" as const,
    contribution: "Complete ML recommendation engine, FastAPI backend, and Streamlit frontend deployment",
  },
];

export const additionalProjectsLink = "https://github.com/devendrarajput8?tab=repositories";

export const experience = [
  {
    title: "AI/ML Developer — Academic and Hackathon Projects",
    duration: "2025–Present",
    type: "Project-Based Technical Experience",
    responsibilities: [
      "Performing exploratory data analysis and data preprocessing",
      "Developing machine learning models for practical problems",
      "Implementing classification, regression and anomaly detection approaches",
      "Evaluating machine learning model performance",
      "Saving and integrating trained machine learning models",
      "Developing REST APIs using FastAPI",
      "Collaborating with frontend and backend developers",
      "Participating in technical hackathons and team-based innovation",
      "Exploring deployment and scalable AI applications",
    ],
  },
];

export const hackathons = [
  { name: "IIIT Delhi Hackathon", year: "2026", type: "participation" as const },
  { name: "Jaypee Noida Hackathon", year: "2026", type: "participation" as const },
  { name: "AKGEC Hackathon", year: "2025", type: "participation" as const },
  { name: "Transport Stack Hackathon 2026", year: "2026", type: "participation" as const },
];

export const technicalEvents = [
  { name: "AWS Builder Challenge", status: "participated" as const },
  { name: "Gemini for Bharat", status: "registered" as const },
];

export const teamInfo = {
  name: "Cosmora",
  structure: [
    { role: "Machine Learning Developer", count: 1 },
    { role: "Frontend Developer", count: 1 },
    { role: "Backend Developer", count: 1 },
  ],
  description: `Cosmora is a multidisciplinary technical team focused on developing innovative and intelligent solutions by combining Artificial Intelligence, Machine Learning and modern software development. The team aims to solve real-world problems through creativity, collaboration and emerging technologies.`,
};

export const certifications: Array<{
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  verificationUrl: string;
  image: string;
}> = [];

export const achievements = [
  "Achieved a CGPA of 8.0/10 in B.Tech",
  "Secured 87.4% in Class XII",
  "Participated in multiple technical hackathons",
  "Developed AI/ML projects addressing real-world challenges",
  "Collaborated with multidisciplinary development teams",
  "Worked on healthcare AI, predictive analytics and intelligent recommendation systems",
  "Gained practical experience in machine learning model integration and API development",
];

export const stats = [
  { label: "CGPA", value: "8.0/10", icon: "award" },
  { label: "Class XII", value: "87.4%", icon: "graduation-cap" },
  { label: "Projects", value: "4+", icon: "folder-kanban" },
  { label: "Hackathons", value: "4", icon: "trophy" },
];

export const footerText = "Designed with creativity, developed with passion and driven by Artificial Intelligence.";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];