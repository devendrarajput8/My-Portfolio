"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { AssetIcon } from "@/components/ui/AssetIcon";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects, additionalProjectsLink } from "@/config/portfolio";
import { Icons } from "@/lib/icons";

const projectIcons: Record<string, string> = {
  "medibridge-ai": "heart-pulse",
  "silent-symptom-diary": "activity",
  "cooperative-gig-services": "users",
  "movie-recommendation": "film",
};

const statusColors: Record<string, "primary" | "secondary" | "outline"> = {
  completed: "primary",
  "in-development": "secondary",
  planned: "outline",
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "Healthcare", "AI", "ML", "Recommendation System", "Multi-Agent System"];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="projects-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/3 via-transparent to-secondary-accent/3" />
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="px-4 py-1.5 rounded-full glass text-sm font-medium gradient-text border border-primary-accent/30 inline-block mb-6">
            Featured Projects
          </span>
          <h2 id="projects-heading" className="section-heading gradient-text mb-6">
            My Work
          </h2>
          <p className="section-subheading mx-auto">
            Selected projects showcasing my expertise in AI/ML, healthcare applications, and intelligent systems.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Project categories"
        >
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeFilter === category}
              aria-controls={`projects-panel-${category}`}
              id={`projects-tab-${category}`}
              onClick={() => setActiveFilter(category)}
              className={cn(
                "px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300",
                activeFilter === category
                  ? "theme-action shadow-lg shadow-primary-accent/30"
                  : "glass text-muted-text hover:text-primary-text hover:border-primary-accent/50"
              )}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            id={`projects-panel-${activeFilter}`}
            role="tabpanel"
            aria-labelledby={`projects-tab-${activeFilter}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                  className="group relative"
                >
                  <Card variant="gradient-border" hover className="h-full overflow-hidden relative card-lift">
                    <div className="relative aspect-video overflow-hidden mb-4 rounded-xl">
                      <Image
                        src={project.thumbnail}
                        alt={project.name + " — project illustration"}
                        unoptimized
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-bg/80 via-transparent to-transparent" />
                      <div className="absolute top-3 right-3">
                        <Badge variant={statusColors[project.status]} size="sm">
                          {project.status === "completed" && "✓ Completed"}
                          {project.status === "in-development" && "🚧 In Development"}
                        </Badge>
                      </div>
                    </div>

                    <CardContent className="space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-heading text-xl font-semibold text-primary-text group-hover:text-primary-accent transition-colors">
                            {project.name}
                          </h3>
                          <p className="text-muted-text text-sm mt-1">{project.role}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <AssetIcon name={projectIcons[project.id]} size={28} />
                        </div>
                      </div>

                      <p className="text-muted-text text-sm leading-relaxed line-clamp-3">
                        {project.description.split("\n\n")[0]}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 6).map((tech, i) => (
                          <Badge key={tech} variant="outline" size="sm">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 6 && (
                          <Badge variant="outline" size="sm">
                            +{project.technologies.length - 6} more
                          </Badge>
                        )}
                      </div>

                      <div className="pt-2 border-t border-border/50">
                        <h4 className="font-medium text-sm text-primary-text mb-2">Key Features</h4>
                        <ul className="space-y-1">
                          {project.features.slice(0, 3).map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-muted-text text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary-accent/50 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                          {project.features.length > 3 && (
                            <li className="flex items-center gap-2 text-muted-text text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary-accent/50 flex-shrink-0" />
                              +{project.features.length - 3} more features
                            </li>
                          )}
                        </ul>
                      </div>
                    </CardContent>

                    <CardFooter className="flex-wrap gap-2">
                      {project.github && (
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Icons.folderGit2 className="w-4 h-4" />}
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            Code
                          </a>
                        </Button>
                      )}
                      {project.liveDemo && (
                        <Button
                          variant="outline"
                          size="sm"
                          icon={<Icons.externalLink className="w-4 h-4" />}
                          iconPosition="right"
                          asChild
                        >
                          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                            Live Demo
                          </a>
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<Icons.eye className="w-4 h-4" />}
                        onClick={() => setSelectedProject(project)}
                      >
                        Details
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.article>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <Card variant="glass" padding="lg" className="max-w-md mx-auto">
                  <p className="text-muted-text">No projects found in this category.</p>
                </Card>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
              className="text-center mt-12"
            >
              <Button
                variant="secondary"
                size="lg"
                icon={<Icons.folderGit2 className="w-5 h-5" />}
                iconPosition="right"
                asChild
              >
                <a href={additionalProjectsLink} target="_blank" rel="noopener noreferrer">
                  Explore All Projects on GitHub
                  <Icons.chevronRight className="w-5 h-5" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {selectedProject && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-strong rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-xl glass hover:bg-secondary-bg transition-colors"
                    aria-label="Close modal"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Badge variant={statusColors[selectedProject.status]} size="sm" className="mb-3">
                        {selectedProject.status === "completed" && "✓ Completed"}
                        {selectedProject.status === "in-development" && "🚧 In Development"}
                      </Badge>
                      <h2 id="project-modal-title" className="font-heading text-2xl sm:text-3xl font-bold text-primary-text mb-2">
                        {selectedProject.name}
                      </h2>
                      <p className="text-muted-text">{selectedProject.category}</p>
                    </div>
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0">
                      <AssetIcon name={projectIcons[selectedProject.id]} size={40} />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-primary-text mb-2">Role</h4>
                      <p className="text-muted-text">{selectedProject.role}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-primary-text mb-2">Contribution</h4>
                      <p className="text-muted-text text-sm">{selectedProject.contribution}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-primary-text mb-3">Description</h4>
                    <div className="prose text-muted-text leading-relaxed space-y-3">
                      {selectedProject.description.split("\n\n").map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-primary-text mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-muted-text">
                          <span className="w-2 h-2 rounded-full bg-primary-accent flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-primary-text mb-3">Technology Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <Badge key={tech} variant="primary" size="sm">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4 border-t border-border/50">
                    {selectedProject.github && (
                      <Button
                        variant="primary"
                        icon={<Icons.folderGit2 className="w-4 h-4" />}
                        asChild
                      >
                        <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                          View Source Code
                        </a>
                      </Button>
                    )}
                    {selectedProject.liveDemo && (
                      <Button
                        variant="outline"
                        icon={<Icons.externalLink className="w-4 h-4" />}
                        iconPosition="right"
                        asChild
                      >
                        <a href={selectedProject.liveDemo} target="_blank" rel="noopener noreferrer">
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}