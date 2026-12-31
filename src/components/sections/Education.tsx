"use client";

import { motion } from "framer-motion";
import { AssetIcon } from "@/components/ui/AssetIcon";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  GraduationCap,
  Award,
  BookOpen,
  TrendingUp,
  MapPin,
  Calendar,
  CheckCircle,
} from "lucide-react";
import { education } from "@/config/portfolio";

const institutionLogos: Record<string, string> = {
  "Ajay Kumar Garg Engineering College (AKGEC)": "/icons/concepts/graduation-cap.svg",
  "T D B S V M Inter College": "/icons/concepts/school.svg",
};

export function Education() {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="education-heading"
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
            Education
          </span>
          <h2 id="education-heading" className="section-heading gradient-text mb-6">
            Academic Background
          </h2>
          <p className="section-subheading mx-auto">
            My educational journey in Computer Science and Artificial Intelligence.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-accent/30 via-primary-accent to-secondary-accent/30 -translate-x-1/2" />
          
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
              className={cn(
                "relative mb-12",
                index % 2 === 0 ? "pl-8 lg:pl-20 lg:pr-20" : "pr-8 lg:pr-20 lg:pl-20"
              )}
            >
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary-accent border-4 border-primary-bg z-10 shadow-lg shadow-primary-accent/50" />
              
              <Card variant="glass-strong" hover className="relative">
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0">
                      {(() => {
                        const src = institutionLogos[edu.institution];
                        if (!src) return (
                          <GraduationCap className="w-7 h-7" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />
                        );
                        return (
                          <AssetIcon src={src} size={40} />
                        );
                      })()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading text-xl font-semibold text-primary-text">{edu.degree}</h3>
                      <p className="text-muted-text mt-1">{edu.institution}</p>
                      {edu.university && (
                        <p className="text-muted-text text-sm">{edu.university}</p>
                      )}
                      {edu.board && (
                        <p className="text-muted-text text-sm">{edu.board}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/50">
                    {edu.location && (
                      <Badge variant="outline" size="sm">
                        <MapPin className="w-3 h-3 mr-1" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                        {edu.location}
                      </Badge>
                    )}
                    {edu.duration && (
                      <Badge variant="primary" size="sm">
                        <Calendar className="w-3 h-3 mr-1" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
                        {edu.duration}
                      </Badge>
                    )}
                    {edu.currentYear && (
                      <Badge variant="secondary" size="sm">
                        <CheckCircle className="w-3 h-3 mr-1" stroke="var(--icon-green)" fill="none" strokeWidth={2} />
                        {edu.currentYear}
                      </Badge>
                    )}
                    {edu.cgpa && (
                      <Badge variant="primary" size="sm" dot>
                        <TrendingUp className="w-3 h-3 mr-1" stroke="var(--icon-orange)" fill="none" strokeWidth={2} />
                        CGPA: {edu.cgpa}
                      </Badge>
                    )}
                    {edu.percentage && (
                      <Badge variant="secondary" size="sm" dot>
                        <Award className="w-3 h-3 mr-1" stroke="var(--icon-pink)" fill="none" strokeWidth={2} />
                        {edu.percentage}
                      </Badge>
                    )}
                    {edu.passingYear && (
                      <Badge variant="outline" size="sm">
                        <Calendar className="w-3 h-3 mr-1" stroke="var(--icon-indigo)" fill="none" strokeWidth={2} />
                        {edu.passingYear}
                      </Badge>
                    )}
                    {edu.status && (
                      <Badge variant="secondary" size="sm">
                        {edu.status}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: education.length * 0.15 }}
            className="text-center mt-12"
          >
            <Card variant="glass" padding="lg" className="max-w-xl mx-auto">
              <h3 className="font-heading text-xl font-semibold text-primary-text mb-4 flex items-center justify-center gap-2">
                <BookOpen className="w-5 h-5 gradient-text" />
                Continuous Learning
              </h3>
              <p className="text-muted-text text-center">
                Currently pursuing B.Tech in AI/ML with focus on Deep Learning, Generative AI, and MLOps. 
                Actively learning through research papers, online courses, and hands-on projects.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}