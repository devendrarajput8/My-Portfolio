"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icons } from "@/lib/icons";
import {
  Award,
  GraduationCap,
  Trophy,
  Star,
  Users,
  Code,
  Brain,
  Target,
  CheckCircle,
} from "lucide-react";
import { achievements, stats } from "@/config/portfolio";

function StatIcon({ iconName }: { iconName: string }) {
  const iconMap: Record<string, { icon: typeof Award; color: string }> = {
    award: { icon: Award, color: "var(--icon-amber)" },
    "graduation-cap": { icon: GraduationCap, color: "var(--icon-purple)" },
    trophy: { icon: Trophy, color: "var(--icon-amber)" },
  };
  const { icon: Icon, color } = iconMap[iconName] || { icon: Award, color: "var(--icon-purple)" };
  return <Icon className="w-7 h-7" stroke={color} fill="none" strokeWidth={2} />;
}

function AwardIcon({ iconName }: { iconName: string }) {
  const iconMap: Record<string, { icon: typeof Award; color: string }> = {
    award: { icon: Award, color: "var(--icon-amber)" },
    "graduation-cap": { icon: GraduationCap, color: "var(--icon-purple)" },
    trophy: { icon: Trophy, color: "var(--icon-amber)" },
    star: { icon: Star, color: "var(--icon-amber)" },
    users: { icon: Users, color: "var(--icon-indigo)" },
    code: { icon: Code, color: "var(--icon-cyan)" },
    brain: { icon: Brain, color: "var(--icon-violet)" },
  };
  const { icon: Icon, color } = iconMap[iconName] || { icon: Award, color: "var(--icon-purple)" };
  return <Icon className="w-6 h-6" stroke={color} fill="none" strokeWidth={2} />;
}

export function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="achievements-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/3 via-transparent to-secondary-accent/3" />
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="px-4 py-1.5 rounded-full glass text-sm font-medium gradient-text border border-primary-accent/30 inline-block mb-6">
            Achievements
          </span>
          <h2 id="achievements-heading" className="section-heading gradient-text mb-6">
            Accomplishments & Recognition
          </h2>
          <p className="section-subheading mx-auto">
            Academic excellence, technical achievements, and recognition in AI/ML competitions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              initial={{ opacity: 0, y: 20 }}
              className="group relative p-6 rounded-2xl glass hover:border-primary-accent/50 transition-all text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 to-secondary-accent/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <StatIcon iconName={stat.icon} />
                </div>
                <p className="font-heading text-3xl font-bold gradient-text">
                  {isInView ? stat.value : stat.value}
                </p>
                <p className="text-muted-text text-sm">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <h3 className="font-heading text-xl font-semibold text-primary-text mb-8 text-center">
            Key Achievements
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              let Icon: typeof Award = Award;
              let iconColor = "var(--icon-amber)";
              
              if (achievement.toLowerCase().includes("cgpa") || achievement.toLowerCase().includes("class")) {
                Icon = GraduationCap;
                iconColor = "var(--icon-purple)";
              } else if (achievement.toLowerCase().includes("hackathon")) {
                Icon = Trophy;
                iconColor = "var(--icon-amber)";
              } else if (achievement.toLowerCase().includes("ai/ml") || achievement.toLowerCase().includes("machine learning")) {
                Icon = Brain;
                iconColor = "var(--icon-violet)";
              } else if (achievement.toLowerCase().includes("team") || achievement.toLowerCase().includes("collaborat")) {
                Icon = Users;
                iconColor = "var(--icon-indigo)";
              } else if (achievement.toLowerCase().includes("healthcare")) {
                Icon = Target;
                iconColor = "var(--icon-pink)";
              }

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                >
                  <Card variant="glass-strong" hover className="h-full">
                    <CardContent className="flex items-start gap-4 h-full">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6" stroke={iconColor} fill="none" strokeWidth={2} />
                      </div>
                      <div className="flex-1">
                        <p className="text-primary-text leading-relaxed">{achievement}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="font-heading text-xl font-semibold text-primary-text mb-8 text-center">
            Recognition & Awards
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Academic Excellence", description: "Consistent high performance in B.Tech AI/ML program with 8.0/10 CGPA", icon: GraduationCap, iconColor: "var(--icon-purple)", status: "verified" },
              { title: "Hackathon Participant", description: "Active participant in 4+ technical hackathons including IIIT Delhi, Jaypee Noida, AKGEC", icon: Trophy, iconColor: "var(--icon-amber)", status: "verified" },
              { title: "Technical Event Attendee", description: "AWS Builder Challenge participant and Gemini for Bharat registrant", icon: Star, iconColor: "var(--icon-amber)", status: "verified" },
              { title: "Team Leadership", description: "ML Developer in Team Cosmora - multidisciplinary technical team", icon: Users, iconColor: "var(--icon-indigo)", status: "verified" },
              { title: "Open Source Contributor", description: "Active GitHub contributor with 4+ public repositories in AI/ML domain", icon: Code, iconColor: "var(--icon-cyan)", status: "verified" },
              { title: "Research Interest", description: "Exploring Generative AI, Agentic AI, and Multi-Agent Systems", icon: Brain, iconColor: "var(--icon-violet)", status: "exploring" },
            ].map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
              >
                <Card variant="glass" hover className="h-full relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant={award.status === "verified" ? "primary" : "secondary"}
                      size="sm"
                    >
                      {award.status === "verified" ? (
                        <>
                          <CheckCircle className="w-3 h-3 mr-1" stroke="var(--icon-green)" fill="none" strokeWidth={2} />
                          Verified
                        </>
                      ) : (
                        <>
                          <Target className="w-3 h-3 mr-1" stroke="var(--icon-pink)" fill="none" strokeWidth={2} />
                          Exploring
                        </>
                      )}
                    </Badge>
                  </div>
                  <CardContent className="flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center mb-4">
                      <award.icon className="w-6 h-6" stroke={award.iconColor} fill="none" strokeWidth={2} />
                    </div>
                    <h4 className="font-heading text-lg font-semibold text-primary-text mb-2">{award.title}</h4>
                    <p className="text-muted-text text-sm flex-1">{award.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}