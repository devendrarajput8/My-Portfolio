"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icons } from "@/lib/icons";
import {
  Trophy,
  Calendar,
  Code,
  Users,
  Award,
  Star,
  Brain,
  Server,
} from "lucide-react";
import { hackathons, technicalEvents, teamInfo } from "@/config/portfolio";

export function Hackathons() {
  return (
    <section
      id="hackathons"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="hackathons-heading"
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
            Hackathons & Events
          </span>
          <h2 id="hackathons-heading" className="section-heading gradient-text mb-6">
            Competitive Programming & Innovation
          </h2>
          <p className="section-subheading mx-auto">
            Active participant in technical hackathons and AI/ML challenges, collaborating with multidisciplinary teams.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="font-heading text-xl font-semibold text-primary-text mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
              Hackathon Participation
            </h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-accent/30 to-secondary-accent/30" />
              {hackathons.map((hackathon, index) => (
                <motion.div
                  key={hackathon.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                  className="relative pl-12 mb-8"
                >
                  <div className="absolute left-4 top-1 w-3 h-3 rounded-full bg-primary-accent border-2 border-primary-bg z-10" />
                  <Card variant="glass-strong" hover className="relative">
                    <CardContent className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0">
                          <Trophy className="w-6 h-6" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-heading text-lg font-semibold text-primary-text">{hackathon.name}</h4>
                          <p className="text-muted-text text-sm mt-1">{hackathon.year}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" size="sm">
                          <Calendar className="w-3 h-3 mr-1" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                          {hackathon.year}
                        </Badge>
                        <Badge variant="primary" size="sm">
                          <Code className="w-3 h-3 mr-1" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />
                          Participation
                        </Badge>
                        <Badge variant="secondary" size="sm">
                          <Users className="w-3 h-3 mr-1" stroke="var(--icon-indigo)" fill="none" strokeWidth={2} />
                          Team Cosmora
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h3 className="font-heading text-xl font-semibold text-primary-text mb-6 flex items-center gap-2">
              <Star className="w-5 h-5" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
              Technical Events & Initiatives
            </h3>
            <div className="space-y-4">
              {technicalEvents.map((event, index) => (
                <motion.div
                  key={event.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                >
                  <Card variant="glass" hover className="relative overflow-hidden">
                    <CardContent className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center">
                          {event.status === "participated" ? (
                            <Award className="w-6 h-6" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
                          ) : (
                            <Star className="w-6 h-6" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-primary-text">{event.name}</h4>
                          <p className="text-muted-text text-sm capitalize">{event.status}</p>
                        </div>
                      </div>
                      <Badge
                        variant={event.status === "participated" ? "primary" : "secondary"}
                        size="sm"
                      >
                        {event.status === "participated" && "✓ Participated"}
                        {event.status === "registered" && "📝 Registered"}
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <Card variant="glass-strong" hover className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 to-secondary-accent/5" />
            <CardContent className="relative space-y-6 p-8">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-8 h-8" stroke="var(--icon-indigo)" fill="none" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary-text mb-2">{teamInfo.name}</h3>
                  <p className="text-muted-text leading-relaxed">{teamInfo.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {teamInfo.structure.map((member, index) => (
                  <motion.div
                    key={member.role}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-xl glass text-center hover:border-primary-accent/50 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center mx-auto mb-3">
                      {index === 0 && <Brain className="w-6 h-6" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />}
                      {index === 1 && <Code className="w-6 h-6" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />}
                      {index === 2 && <Server className="w-6 h-6" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />}
                    </div>
                    <h4 className="font-medium text-primary-text">{member.role}</h4>
                    <p className="text-muted-text text-sm mt-1">{member.count} member</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {[
            { label: "Hackathons", value: "4", icon: Trophy, color: "var(--icon-amber)" },
            { label: "Team Members", value: "3", icon: Users, color: "var(--icon-indigo)" },
            { label: "Events", value: "6+", icon: Calendar, color: "var(--icon-cyan)" },
          ].map((stat, index) => (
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
                  <stat.icon className="w-7 h-7" stroke={stat.color} fill="none" strokeWidth={2} />
                </div>
                <p className="font-heading text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-muted-text text-sm">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}