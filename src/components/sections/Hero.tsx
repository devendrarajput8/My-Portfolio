"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { NeuralNetworkBackground } from "@/components/animations/NeuralNetworkBackground";
import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { Icons } from "@/lib/icons";
import { AssetIcon } from "@/components/ui/AssetIcon";
import { personalInfo, introduction, animatedTitles, ctaButtons, socialLinks } from "@/config/portfolio";

export function Hero() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [typewriterText, setTypewriterText] = useState("");
  const typewriterRef = useRef<number | null>(null);

  useEffect(() => {
    const titles = animatedTitles;
    let charIndex = 0;
    let isDeleting = false;
    let currentTitle = titles[0];

    const type = () => {
      if (isDeleting) {
        setTypewriterText(currentTitle.slice(0, charIndex - 1));
        charIndex--;
      } else {
        setTypewriterText(currentTitle.slice(0, charIndex + 1));
        charIndex++;
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentTitle.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        currentTitle = titles[(currentTitleIndex + 1) % titles.length];
        typeSpeed = 500;
      }

      typewriterRef.current = window.setTimeout(type, typeSpeed);
    };

    typewriterRef.current = window.setTimeout(type, 1000);

    return () => {
      if (typewriterRef.current) clearTimeout(typewriterRef.current);
    };
  }, [currentTitleIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        const projectsSection = document.getElementById("projects");
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <NeuralNetworkBackground className="opacity-50" nodeCount={40} connectionDistance={140} speed={0.25} />
      <ParticleBackground className="opacity-30" particleCount={60} />

      <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 via-transparent to-secondary-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--primary-accent)_0%,_transparent_70%)] opacity-20" />

      <div className="section-container relative z-10 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-6 flex items-center justify-center lg:justify-start gap-3"
            >
              <span className="px-4 py-1.5 rounded-full glass text-sm font-medium gradient-text border border-primary-accent/30">
                <Icons.sparkles className="w-4 h-4 inline-block mr-1" />
                AI/ML Developer
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6"
            >
              <span className="text-primary-text">Hi, I&apos;m </span>
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="mb-6 min-h-[60px]"
            >
              <p className="font-heading text-2xl sm:text-3xl font-medium text-primary-text mb-2">
                {personalInfo.title.split("|")[0].trim()}
              </p>
              <div className="h-10 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentTitleIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="gradient-text font-medium"
                  >
                    {typewriterText}
                  </motion.span>
                </AnimatePresence>
                <motion.span
                  className="ml-2 w-3 h-8 gradient-text animate-pulse"
                  aria-hidden="true"
                >
                  |
                </motion.span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              className="text-lg sm:text-xl text-muted-text max-w-xl leading-relaxed mb-10"
            >
              {introduction}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center sm:items-start justify-center lg:justify-start gap-4 mb-12"
            >
              {ctaButtons.map((btn, index) => (
                <motion.button
                  key={btn.label}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={(e) => {
                    if (btn.href.startsWith("#")) {
                      e.preventDefault();
                      const section = document.getElementById(btn.href.slice(1));
                      if (section) section.scrollIntoView({ behavior: "smooth" });
                    } else if (btn.download) {
                      // Let browser handle download
                    } else if (btn.external) {
                      // Let browser handle external link
                    }
                  }}
                >
                  <Button
                    variant={btn.variant}
                    size="lg"
                    icon={
                      btn.label.includes("Projects")
                        ? <Icons.code className="w-5 h-5" />
                        : btn.label.includes("Resume")
                        ? <Icons.download className="w-5 h-5" />
                        : btn.label.includes("GitHub")
                        ? <Icons.folderGit2 className="w-5 h-5" />
                        : <Icons.arrowRight className="w-5 h-5" />
                    }
                    iconPosition="right"
                    asChild={btn.href.startsWith("#") || btn.download || btn.external}
                  >
                    {btn.href.startsWith("#") ? (
                      <Link href={btn.href}>{btn.label}</Link>
                    ) : btn.download ? (
                      <a href={btn.href} download>{btn.label}</a>
                    ) : btn.external ? (
                      <a href={btn.href} target="_blank" rel="noopener noreferrer">{btn.label}</a>
                    ) : (
                      <Link href={btn.href}>{btn.label}</Link>
                    )}
                  </Button>
                </motion.button>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-6"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-all duration-300 group"
                  aria-label={social.name}
                >
                  {social.icon === "github" && <AssetIcon src="/icons/technologies/github.svg" size={24} />}
                  {social.icon === "linkedin" && <AssetIcon src="/icons/technologies/linkedin.svg" size={24} />}
                  {social.icon === "mail" && <Icons.mail className="w-6 h-6 transition-transform group-hover:scale-110" />}
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[380px] h-[380px] sm:w-[420px] sm:h-[420px] lg:w-[480px] lg:h-[480px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 rounded-full blur-3xl animate-pulse-glow" />
              <div className="absolute inset-4 bg-gradient-to-br from-primary-accent/10 to-secondary-accent/10 rounded-full blur-2xl" />
              <div className="absolute inset-8 bg-primary-bg/50 rounded-full border border-primary-accent/20" />

              <div className="relative w-full h-full rounded-full overflow-hidden glass-strong border border-primary-accent/20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 to-secondary-accent/5" />
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <Icons.code className="w-32 h-32 mx-auto mb-6 gradient-text opacity-80 animate-float" />
                    <p className="font-heading text-2xl font-bold text-primary-text mb-1">AI/ML</p>
                    <p className="text-secondary-accent font-medium">Engineer</p>
                    <div className="mt-8 flex items-center justify-center gap-4 text-xs text-muted-text">
                      <span className="flex items-center gap-1">
                        <Icons.sparkles className="w-3 h-3 text-primary-accent" />
                        ML Models
                      </span>
                      <span className="flex items-center gap-1">
                        <Icons.sparkles className="w-3 h-3 text-secondary-accent" />
                        Deep Learning
                      </span>
                      <span className="flex items-center gap-1">
                        <Icons.sparkles className="w-3 h-3 text-primary-accent" />
                        GenAI
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full glass border border-primary-accent/30 flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
                <Icons.folderGit2 className="w-10 h-10 gradient-text" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full glass border border-secondary-accent/30 flex items-center justify-center animate-float" style={{ animationDelay: "2s" }}>
                <Icons.sparkles className="w-8 h-8 text-secondary-accent" />
              </div>
              <div className="absolute top-1/2 -right-6 w-16 h-16 rounded-full glass border border-primary-accent/20 flex items-center justify-center animate-float" style={{ animationDelay: "1.5s" }}>
                <Icons.link2 className="w-7 h-7 text-secondary-accent" />
              </div>
              <div className="absolute bottom-1/2 -left-6 w-12 h-12 rounded-full glass border border-secondary-accent/20 flex items-center justify-center animate-float" style={{ animationDelay: "2.5s" }}>
                <Icons.mail className="w-5 h-5 text-primary-accent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-text"
      >
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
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
    </section>
  );
}