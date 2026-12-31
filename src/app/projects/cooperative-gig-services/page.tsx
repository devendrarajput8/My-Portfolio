"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { projects } from "@/config/portfolio";
import { Icons } from "@/lib/icons";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const project = projects.find(p => p.id === "cooperative-gig-services")!;

export default function CooperativeGigServicesPage() {
  return (
      <div className="relative z-10 min-h-screen text-primary-text">
        <CustomCursor />



        <Navbar />

        <main id="main-content" className="pt-20">
          <section className="relative py-20 sm:py-28 lg:py-32 overflow-hidden" aria-labelledby="project-heading">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/3 via-transparent to-secondary-accent/3" />
            <div className="section-container relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-4xl mx-auto"
              >
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-muted-text hover:text-primary-accent transition-colors mb-8"
                >
                  <Icons.arrowLeft className="w-4 h-4" />
                  Back to Projects
                </Link>

                <div className="mb-8">
                  <Badge variant={project.status === "completed" ? "primary" : "secondary"} size="sm" className="mb-4">
                    {project.status === "completed" && "✓ Completed"}
                    {project.status === "in-development" && "🚧 In Development"}
                  </Badge>
                  <h1 id="project-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
                    {project.name}
                  </h1>
                  <p className="text-secondary-accent text-lg font-medium">{project.category}</p>
                </div>

                <div className="aspect-video relative overflow-hidden rounded-2xl mb-12 bg-gradient-to-br from-primary-accent/10 to-secondary-accent/10 flex items-center justify-center">
                  <Image src={project.thumbnail} alt={project.name + " — project illustration"} fill unoptimized className="object-contain" sizes="(max-width: 768px) 100vw, 1100px" />
                </div>

                <div className="grid lg:grid-cols-3 gap-8 mb-12">
                  <div className="lg:col-span-2 space-y-8">
                    <div>
                      <h2 className="font-heading text-2xl font-bold text-primary-text mb-4">Overview</h2>
                      <div className="prose text-muted-text leading-relaxed space-y-4">
                        {project.description.split("\n\n").map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h2 className="font-heading text-2xl font-bold text-primary-text mb-4">Key Features</h2>
                      <ul className="space-y-3">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3 text-muted-text">
                            <span className="w-2 h-2 rounded-full bg-primary-accent flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h2 className="font-heading text-2xl font-bold text-primary-text mb-4">My Contribution</h2>
                      <p className="text-muted-text leading-relaxed">{project.contribution}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 rounded-2xl glass border border-primary-accent/20">
                      <h3 className="font-heading text-lg font-semibold text-primary-text mb-4 flex items-center gap-2">
                        <Icons.code className="w-5 h-5 gradient-text" />
                        Technology Stack
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="primary" size="sm">{tech}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 rounded-2xl glass">
                      <h3 className="font-heading text-lg font-semibold text-primary-text mb-4 flex items-center gap-2">
                        <Icons.award className="w-5 h-5 gradient-text" />
                        Project Details
                      </h3>
                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-muted-text">Role</dt>
                          <dd className="text-primary-text font-medium">{project.role}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-muted-text">Status</dt>
                          <dd className="text-primary-text font-medium capitalize">{project.status.replace("-", " ")}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-col gap-3 pt-4 border-t border-border/50">
                      {project.github && (
                        <Button
                          variant="primary"
                          icon={<Icons.folderGit2 className="w-4 h-4" />}
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            View Source Code
                          </a>
                        </Button>
                      )}
                      {project.liveDemo && (
                        <Button
                          variant="outline"
                          icon={<Icons.externalLink className="w-4 h-4" />}
                          iconPosition="right"
                          asChild
                        >
                          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                            Live Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
  );
}