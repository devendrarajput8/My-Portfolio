"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Icons } from "@/lib/icons";
import { personalInfo, projects as allProjects } from "@/config/portfolio";
import { ProfileScene } from "./ProfileScene";
import { HolographicCard } from "./HolographicCard";



interface CTAButton {
  text: string;
  variant: "primary" | "outline" | "ghost";
  href: string;
  icon?: React.ReactNode;
  external?: boolean;
  download?: boolean;
}

interface StoryStage {
  progress: [number, number];
  rotation: [number, number, number];
  position: [number, number, number];
  scale: number;
  info: {
    title: string;
    subtitle: string;
    cards: Array<{
      title: string;
      description: string;
      link?: string;
      linkText?: string;
      icon?: React.ReactNode;
    }>;
    cta?: Array<CTAButton>;
  };
}

const storyStages: StoryStage[] = [
  {
    progress: [0, 0.2],
    rotation: [0, 0, 0],
    position: [0, 0, 0],
    scale: 1,
    info: {
      title: "Devendra Kumar",
      subtitle: "AI/ML Developer • Aspiring Machine Learning Engineer",
      cards: [
        { title: "Building Intelligent Solutions", description: "Passionate about creating AI systems that solve real-world problems through machine learning and data-driven approaches.", icon: <Icons.brain className="w-5 h-5" /> },
        { title: "Healthcare AI & Anomaly Detection", description: "Experience developing ML systems for healthcare monitoring, predictive analytics, and intelligent workforce allocation.", icon: <Icons.heart className="w-5 h-5" /> },
        { title: "Research & Innovation", description: "Actively exploring Generative AI, Agentic AI, Multi-Agent Systems, and MLOps for production-ready AI applications.", icon: <Icons.lightbulb className="w-5 h-5" /> },
      ],
      cta: [
        { text: "Explore My Projects", variant: "primary", href: "/projects", icon: <Icons.code className="w-4 h-4" /> },
        { text: "Download Resume", variant: "outline", href: "/resume.pdf", download: true, icon: <Icons.download className="w-4 h-4" /> },
      ],
    },
  },
  {
    progress: [0.2, 0.4],
    rotation: [0.15, -0.5, 0],
    position: [-1.5, 0.5, -1],
    scale: 0.95,
    info: {
      title: "Education & Academic Journey",
      subtitle: "Building a Strong Foundation in AI & Machine Learning",
      cards: [
        { title: "Ajay Kumar Garg Engineering College", description: "B.Tech in Artificial Intelligence and Machine Learning • CGPA: 8.0/10 • Expected Graduation: 2029", icon: <Icons.graduationCap className="w-5 h-5" /> },
        { title: "Intermediate (Class XII)", description: "T D B S V M Inter College • UP Board • 87.4% • 2025", icon: <Icons.award className="w-5 h-5" /> },
        { title: "High School (Class X)", description: "T D B S V M Inter College • UP Board • 79.6% • 2023", icon: <Icons.award className="w-5 h-5" /> },
      ],
      cta: [
        { text: "View Education Details", variant: "outline", href: "/education", icon: <Icons.graduationCap className="w-4 h-4" /> },
      ],
    },
  },
  {
    progress: [0.4, 0.6],
    rotation: [0, 1, 0.1],
    position: [1.5, 0, -0.5],
    scale: 0.95,
    info: {
      title: "Technical Expertise",
      subtitle: "Modern AI/ML Stack & Development Tools",
      cards: [
        { title: "Core Languages", description: "Python, C, SQL", icon: <Icons.terminal className="w-5 h-5" /> },
        { title: "Machine Learning", description: "Scikit-learn, PyTorch, Pandas, NumPy, Matplotlib, Seaborn", icon: <Icons.brain className="w-5 h-5" /> },
        { title: "MLOps & Deployment", description: "FastAPI, Docker, PostgreSQL, Git, GitHub Actions", icon: <Icons.server className="w-5 h-5" /> },
        { title: "Currently Exploring", description: "Generative AI, Agentic AI, Multi-Agent Systems, MLOps, Cloud Computing", icon: <Icons.rocket className="w-5 h-5" /> },
      ],
      cta: [
        { text: "View All Skills", variant: "outline", href: "/skills", icon: <Icons.code className="w-4 h-4" /> },
      ],
    },
  },
  {
    progress: [0.6, 0.8],
    rotation: [-0.1, 0.5, 0],
    position: [0, -0.5, 1],
    scale: 0.95,
    info: {
      title: "Featured Projects",
      subtitle: "Real-World AI/ML Applications Solving Complex Problems",
      cards: allProjects.map((project) => ({
        title: project.name,
        description: project.description.split("\n\n")[0],
        link: project.github || project.liveDemo,
        linkText: "View Project",
        icon: <Icons.folderKanban className="w-5 h-5" />,
      })),
      cta: [
        { text: "View All Projects", variant: "outline", href: "/projects", icon: <Icons.folderGit2 className="w-4 h-4" /> },
      ],
    },
  },
  {
    progress: [0.8, 1],
    rotation: [0, 0, 0],
    position: [0, 0, 0],
    scale: 1,
    info: {
      title: "Let's Build Something Intelligent",
      subtitle: "Open to collaborations, internships, and opportunities in AI/ML",
      cards: [
        { title: "Available For", description: "ML Engineering Internships • AI Research • Data Science Roles • Open Source Collaboration", icon: <Icons.briefcase className="w-5 h-5" /> },
        { title: "Connect With Me", description: "Based in Uttar Pradesh, India • Open to remote opportunities worldwide", icon: <Icons.globe className="w-5 h-5" /> },
      ],
      cta: [
        { text: "Email Me", variant: "primary", href: `mailto:${personalInfo.email}`, icon: <Icons.mail className="w-4 h-4" /> },
        { text: "LinkedIn", variant: "outline", href: personalInfo.linkedin, external: true, icon: <Icons.link2 className="w-4 h-4" /> },
        { text: "GitHub", variant: "ghost", href: personalInfo.github, external: true, icon: <Icons.folderGit2 className="w-4 h-4" /> },
      ],
    },
  },
];

export function InteractiveProfile() {
  const [currentStage, setCurrentStage] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const profileSectionRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const currentStageRef = useRef(0);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(media.matches);
    sync(); media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = profileSectionRef.current;
      if (!section || !media.matches) return;
      const distance = section.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / Math.max(1, distance)));
      if (progressBarRef.current) progressBarRef.current.style.transform = `scaleX(${progress})`;
      const stage = Math.min(4, Math.floor(progress * 5));
      if (stage !== currentStageRef.current) { currentStageRef.current = stage; setCurrentStage(stage); }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", schedule);
    schedule();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
  const scrollToStage = (stage: StoryStage) => {
    const section = profileSectionRef.current;
    if (!section) return;
    const index = storyStages.indexOf(stage);
    if (!window.matchMedia("(min-width: 1024px) and (min-height: 700px)").matches) {
      currentStageRef.current = index; setCurrentStage(index);
      if (progressBarRef.current) progressBarRef.current.style.transform = `scaleX(${(index+1)/5})`;
      return;
    }
    const start = window.scrollY + section.getBoundingClientRect().top;
    window.scrollTo({top: start + (section.offsetHeight-window.innerHeight)*(stage.progress[0]+stage.progress[1])/2, behavior: prefersReducedMotion ? "instant" : "smooth"});
  };
  const currentStageData = storyStages[currentStage];

  return (
    <div 
      ref={profileSectionRef} 
      className="profile-story relative w-full"
    >
      <div className="profile-sticky">
      {/* Neural Network Environment Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{background: "radial-gradient(ellipse at 75% 35%, rgba(139,92,246,.09), transparent 65%)"}} />

      {/* Main Content - Two Column Layout */}
      <div className="profile-columns relative z-10 flex flex-col lg:flex-row">
        {/* Left Column - Story Information (40%) */}
        <div className="relative lg:w-2/5 w-full flex flex-col justify-center px-6 lg:px-12 py-6 lg:py-0">
          {/* Scroll Progress Indicator - uses DOM ref for transform */}
          <div className="absolute top-0 left-6 right-6 h-0.5 bg-primary-bg/50 z-50">
            <div
              ref={progressBarRef}
              className="h-full bg-gradient-to-r from-primary-accent to-secondary-accent origin-left"
              style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
            />
          </div>

          {/* Stage Indicator */}
          <div className="hidden lg:flex lg:absolute lg:left-2 lg:top-1/2 lg:-translate-y-1/2 z-40 flex-col items-start gap-4">
            {storyStages.map((stage, index) => (
              <motion.button
                key={index}
                onClick={() => scrollToStage(stage)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentStage ? "bg-primary-accent w-6" : "bg-muted-text/30 hover:bg-muted-text/50"}`}
                aria-label={`Go to ${stage.info.title}`}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          {/* Stage Information Panel */}
          <motion.div
            key={currentStage}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="profile-story-panel glass-strong p-6 lg:p-7 rounded-2xl border border-primary-accent/20 max-w-xl mx-auto lg:mx-0 w-full"
          >
            <span className="px-3 py-1 text-xs font-medium gradient-text border border-primary-accent/30 rounded-full mb-4 inline-block">
              Stage {currentStage + 1} of {storyStages.length}
            </span>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-primary-text mb-2">{currentStageData.info.title}</h2>
            <p className="text-secondary-accent mb-6">{currentStageData.info.subtitle}</p>

            <div className="space-y-3 mb-5">
              {currentStageData.info.cards.map((card, i) => (
                <HolographicCard
                  key={i}
                  title={card.title}
                  description={card.description}
                  link={card.link}
                  linkText={card.linkText}
                  icon={card.icon}
                  delay={i * 0.1}
                />
              ))}
            </div>

            {currentStageData.info.cta && (
              <div className="flex flex-wrap gap-3">
                {currentStageData.info.cta.map((btn, i) => (
                  <motion.a
                    key={i}
                    href={btn.href}
                    target={btn.external ? "_blank" : undefined}
                    rel={btn.external ? "noopener noreferrer" : undefined}
                    download={btn.download}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                      btn.variant === "primary"
                        ? "theme-action shadow-lg shadow-primary-accent/30 hover:shadow-xl"
                        : btn.variant === "outline"
                        ? "border-2 border-primary-accent text-primary-accent hover:bg-primary-accent/10"
                        : "text-muted-text hover:text-primary-text hover:bg-secondary-bg"
                    }`}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {btn.icon && <span>{btn.icon}</span>}
                    {btn.text}
                  </motion.a>
                ))}
              </div>
            )}
          </motion.div>

          {/* Mobile Stage Indicator */}
          <div className="lg:hidden relative mx-auto mt-4 z-40 flex items-center gap-3 glass-strong px-4 py-2 rounded-full border border-primary-accent/20">
            {storyStages.map((stage, index) => (
              <button
                key={index}
                onClick={() => scrollToStage(stage)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentStage ? "bg-primary-accent w-5" : "bg-muted-text/30"}`}
                aria-label={`Go to ${stage.info.title}`}
              />
            ))}
          </div>
        </div>

        {/* Right Column - Interactive Profile (60%) */}
        <div className="relative lg:w-3/5 w-full flex items-center justify-center px-3 lg:px-4 py-4 lg:py-0">
          <ProfileScene rotation={currentStageData.rotation} prefersReducedMotion={prefersReducedMotion} />
        </div>
      </div>

      {/* Scroll Hint - only show on first stage */}
      {currentStage === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="hidden absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-muted-text pointer-events-none"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore my journey</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-primary-accent/30 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-primary-accent"
            />
          </motion.div>
        </motion.div>
      )}
      </div>
    </div>
  );
}