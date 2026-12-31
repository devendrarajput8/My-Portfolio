"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Target, BookOpen, Layers, Rocket } from "lucide-react";
import { AssetIcon } from "@/components/ui/AssetIcon";
import { aboutInfo } from "@/config/portfolio";

const interestIcons: Record<string, string> = {
  "Artificial Intelligence": "brain-circuit",
  "Machine Learning": "brain",
  "Deep Learning": "network",
  "Generative AI": "sparkles",
  "Agentic AI": "bot",
  "Data Science": "chart",
  "Backend Development": "server",
  "AI Automation": "workflow",
  "Model Deployment": "rocket",
  "Research and Innovation": "microscope",
};

export function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/3 via-transparent to-secondary-accent/3" />
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="px-4 py-1.5 rounded-full glass text-sm font-medium gradient-text border border-primary-accent/30 inline-block mb-6">
            About Me
          </span>
          <h2 id="about-heading" className="section-heading gradient-text mb-6">
            Get to Know Me
          </h2>
          <p className="section-subheading mx-auto">
            Passionate about building intelligent systems that solve real-world problems through AI and Machine Learning.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <Card variant="glass-strong" hover>
              <CardContent className="space-y-6">
                <h3 className="font-heading text-2xl font-semibold text-primary-text">
                  My Journey
                </h3>
                <div className="prose text-muted-text leading-relaxed space-y-4">
                  {aboutInfo.description.split("\n\n").map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card variant="glass" hover padding="lg">
              <h3 className="font-heading text-xl font-semibold text-primary-text mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 gradient-text" />
                Career Goals
              </h3>
              <ul className="space-y-4">
                {[
                  "Become a proficient Machine Learning Engineer with expertise in Deep Learning and Generative AI",
                  "Contribute to production-ready AI systems and Agentic AI applications",
                  "Build scalable ML pipelines and MLOps infrastructure",
                  "Publish research in top-tier AI/ML conferences and journals",
                  "Mentor and collaborate with aspiring AI developers",
                ].map((goal, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-text">
                    <span className="w-2 h-2 rounded-full bg-primary-accent mt-2 flex-shrink-0" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="space-y-6"
          >
            <Card variant="glass-strong" hover>
              <CardContent className="space-y-6">
                <h3 className="font-heading text-2xl font-semibold text-primary-text">
                  Areas of Interest
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {aboutInfo.interests.map((interest, index) => {
                    const icon = interestIcons[interest] ?? "brain-circuit";
                    return (
                      <motion.button
                        key={interest}
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ delay: index * 0.05 }}
                        className="group relative p-5 rounded-xl glass text-left hover:border-primary-accent/50 hover:bg-secondary-bg transition-all duration-300 flex items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                          <AssetIcon name={icon} size={32} />
                        </div>
                        <span className="font-medium text-primary-text group-hover:text-primary-accent transition-colors">
                          {interest}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card variant="glass" hover padding="lg">
              <h3 className="font-heading text-xl font-semibold text-primary-text mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 gradient-text" />
                What I&apos;m Currently Exploring
              </h3>
              <div className="flex flex-wrap gap-2">
                {aboutInfo.description.split(".").slice(0, 3).map((item, index) => (
                  <Badge key={index} variant="primary" size="sm" dot>
                    {item.trim()}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { label: "CGPA", value: "8.0/10", icon: Target, color: "primary" },
            { label: "Class XII", value: "87.4%", icon: BookOpen, color: "secondary" },
            { label: "Projects", value: "4+", icon: Layers, color: "primary" },
            { label: "Hackathons", value: "4", icon: Rocket, color: "secondary" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              initial={{ opacity: 0, y: 20 }}
              className="group relative p-6 rounded-2xl glass hover:border-primary-accent/50 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 to-secondary-accent/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <stat.icon className="w-7 h-7 gradient-text" />
                </div>
                <div>
                  <p className="font-heading text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-muted-text text-sm">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}