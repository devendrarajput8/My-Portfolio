"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icons } from "@/lib/icons";
import {
  Briefcase,
  Calendar,
  Code,
  Brain,
  Zap,
  GitBranch,
  ClipboardCheck,
  Database,
  Server,
  Users,
  Trophy,
  Rocket,
  Code as CodeXml,
  BarChart3,
} from "lucide-react";
import { AssetIcon } from "@/components/ui/AssetIcon";
import { experience } from "@/config/portfolio";

const responsibilityIcons: Record<string, string> = {
  "Performing exploratory data analysis and data preprocessing": "chart",
  "Developing machine learning models for practical problems": "brain",
  "Implementing classification, regression and anomaly detection approaches": "code",
  "Evaluating machine learning model performance": "clipboard-check",
  "Saving and integrating trained machine learning models": "database",
  "Developing REST APIs using FastAPI": "server",
  "Collaborating with frontend and backend developers": "users",
  "Participating in technical hackathons and team-based innovation": "trophy",
  "Exploring deployment and scalable AI applications": "rocket",
};

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="experience-heading"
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
            Experience
          </span>
          <h2 id="experience-heading" className="section-heading gradient-text mb-6">
            Professional Journey
          </h2>
          <p className="section-subheading mx-auto">
            Project-based technical experience in AI/ML development, hackathons, and collaborative innovation.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-accent/30 via-primary-accent to-secondary-accent/30 -translate-x-1/2" />
          
          {experience.map((exp, expIndex) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: expIndex * 0.15 }}
              className="relative mb-12 pl-8 lg:pl-20 lg:pr-20"
            >
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary-accent border-4 border-primary-bg z-10 shadow-lg shadow-primary-accent/50" />
              
              <Card variant="glass-strong" hover className="relative">
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-7 h-7" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading text-xl font-semibold text-primary-text">{exp.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-muted-text text-sm">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                          {exp.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Badge variant="outline" size="sm">{exp.type}</Badge>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {exp.responsibilities.map((responsibility, respIndex) => (
                      <motion.div
                        key={responsibility}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, ease: "easeOut", delay: respIndex * 0.05 }}
                        className="flex items-start gap-4 p-4 rounded-xl glass hover:bg-secondary-bg transition-colors group"
                      >
                        <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <AssetIcon name={responsibilityIcons[responsibility] ?? "code"} size={26} />
                        </div>
                        <p className="text-muted-text text-sm leading-relaxed pt-1">{responsibility}</p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: experience.length * 0.15 }}
            className="text-center mt-12"
          >
            <Card variant="glass" padding="lg" className="max-w-xl mx-auto">
              <h3 className="font-heading text-xl font-semibold text-primary-text mb-4 flex items-center justify-center gap-2">
                <Rocket className="w-5 h-5" stroke="var(--icon-orange)" fill="none" strokeWidth={2} />
                Internship Opportunities
              </h3>
              <p className="text-muted-text text-center mb-4">
                Actively seeking internship opportunities in Machine Learning, AI Research, and Data Science roles.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="primary" size="sm" dot>ML Engineering</Badge>
                <Badge variant="secondary" size="sm" dot>AI Research</Badge>
                <Badge variant="primary" size="sm" dot>Data Science</Badge>
                <Badge variant="secondary" size="sm" dot>MLOps</Badge>
                <Badge variant="primary" size="sm" dot>Generative AI</Badge>
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { label: "Years Coding", value: "3+", icon: Code, color: "var(--icon-purple)" },
            { label: "ML Projects", value: "4+", icon: Brain, color: "var(--icon-violet)" },
            { label: "Hackathons", value: "4", icon: Trophy, color: "var(--icon-amber)" },
            { label: "Tech Stack", value: "20+", icon: Zap, color: "var(--icon-cyan)" },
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
                  <stat.icon className="w-7 h-7" stroke={stat.color} fill="none" strokeWidth={2} />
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