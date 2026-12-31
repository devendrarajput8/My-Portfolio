"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { AssetIcon } from "@/components/ui/AssetIcon";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { personalInfo, skills, experience, projects, education } from "@/config/portfolio";
import { Icons } from "@/lib/icons";
import { FileText, Award, CheckCircle, Download, Eye, Brain, Code, FolderKanban, GraduationCap, Briefcase } from "lucide-react";

const institutionLogos: Record<string, string> = {
  "Ajay Kumar Garg Engineering College (AKGEC)": "/icons/concepts/graduation-cap.svg",
  "T D B S V M Inter College": "/icons/concepts/school.svg",
};

export function Resume() {
  const [showPreview, setShowPreview] = useState(false);
  const [activePreviewTab, setActivePreviewTab] = useState<string>("summary");
  const pdfRef = useRef<HTMLIFrameElement>(null);

  const previewTabs = [
    { id: "summary", label: "Professional Summary", icon: Icons.fileText },
    { id: "skills", label: "Technical Skills", icon: Icons.code },
    { id: "experience", label: "Experience", icon: Icons.briefcase },
    { id: "projects", label: "Projects", icon: Icons.folderKanban },
    { id: "education", label: "Education", icon: Icons.graduationCap },
  ];

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = personalInfo.resumeUrl;
    link.download = "Devendra_Kumar_Resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewPDF = () => {
    setShowPreview(true);
  };

  return (
    <section
      id="resume"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="resume-heading"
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
            Resume
          </span>
          <h2 id="resume-heading" className="section-heading gradient-text mb-6">
            Download & View Resume
          </h2>
          <p className="section-subheading mx-auto">
            Access my complete professional profile, technical skills, and project portfolio.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid lg:grid-cols-2 gap-8 mb-12"
          >
            <Card variant="glass-strong" hover className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 to-secondary-accent/5" />
              <CardContent className="relative space-y-6 p-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center">
                    <FileText className="w-8 h-8" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-primary-text">Devendra Kumar Resume</h3>
                    <p className="text-muted-text text-sm">AI/ML Developer | Aspiring Machine Learning Engineer</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Format", value: "PDF", icon: FileText, color: "var(--icon-purple)" },
                    { label: "Pages", value: "2", icon: Award, color: "var(--icon-amber)" },
                    { label: "Last Updated", value: "2025", icon: CheckCircle, color: "var(--icon-green)" },
                    { label: "Version", value: "1.0", icon: CheckCircle, color: "var(--icon-green)" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl glass">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center">
                        <item.icon className="w-5 h-5" stroke={item.color} fill="none" strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-muted-text text-xs">{item.label}</p>
                        <p className="font-medium text-primary-text">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-border/50 space-y-3">
                  <Button
                    size="lg"
                    className="w-full"
                    icon={<Download className="w-5 h-5" stroke="#fff" fill="none" strokeWidth={2} />}
                    iconPosition="left"
                    onClick={handleDownload}
                  >
                    Download Resume
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full"
                    icon={<Eye className="w-5 h-5" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />}
                    iconPosition="left"
                    onClick={handleViewPDF}
                  >
                    View in Browser
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card variant="glass-strong" hover className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 to-secondary-accent/5" />
              <CardContent className="relative space-y-6 p-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center">
                    <Eye className="w-8 h-8" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-primary-text">Quick Preview</h3>
                    <p className="text-muted-text text-sm">Key highlights from my resume</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl glass">
                    <h4 className="font-medium text-primary-text mb-3 flex items-center gap-2">
                      <Brain className="w-4 h-4" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />
                      Professional Summary
                    </h4>
                    <p className="text-muted-text text-sm leading-relaxed">
                      Passionate AI/ML student with hands-on experience in healthcare AI systems, 
                      anomaly detection, demand forecasting, and recommendation systems. 
                      Skilled in Python, ML libraries, FastAPI, and deploying scalable ML solutions.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl glass">
                    <h4 className="font-medium text-primary-text mb-3 flex items-center gap-2">
                      <Code className="w-4 h-4" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                      Core Competencies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {["Python", "Machine Learning", "Deep Learning", "FastAPI", "PostgreSQL", "MLOps", "Generative AI"].map((skill) => (
                        <Badge key={skill} variant="primary" size="sm">{skill}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl glass">
                    <h4 className="font-medium text-primary-text mb-3 flex items-center gap-2">
                      <FolderKanban className="w-4 h-4" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
                      Featured Projects
                    </h4>
                    <div className="space-y-2">
                      {projects.slice(0, 3).map((project) => (
                        <div key={project.id} className="flex items-center justify-between gap-2 p-2 rounded-lg glass hover:bg-secondary-bg transition-colors">
                          <span className="text-sm font-medium text-primary-text truncate">{project.name}</span>
                          <Badge variant="outline" size="sm">{project.status === "completed" ? "Done" : "WIP"}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <Card variant="glass-strong" className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-heading text-xl font-bold text-primary-text">Interactive Resume Preview</h3>
                  <div className="flex items-center gap-2">
                    {previewTabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActivePreviewTab(tab.id)}
                        className={cn(
                          "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                          activePreviewTab === tab.id
                            ? "theme-action"
                            : "text-muted-text hover:text-primary-text hover:bg-secondary-bg"
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  {activePreviewTab === "summary" && (
                    <div className="prose text-muted-text leading-relaxed space-y-4">
                      <h4 className="font-heading text-lg font-semibold text-primary-text">Professional Summary</h4>
                      <p>
                        Passionate Artificial Intelligence and Machine Learning student with a strong interest in 
                        building intelligent, data-driven solutions to real-world problems. Experienced in developing 
                        machine learning models, AI-powered applications, and scalable backend systems using Python, 
                        FastAPI, and modern ML libraries.
                      </p>
                      <p>
                        Proven track record in healthcare AI systems, anomaly detection, demand forecasting, 
                        intelligent workforce allocation, and recommendation systems. Actively participates in 
                        hackathons and collaborative technical projects. Seeking to leverage expertise in 
                        Deep Learning, Generative AI, and MLOps as a Machine Learning Engineer.
                      </p>
                    </div>
                  )}

                  {activePreviewTab === "skills" && (
                    <div className="space-y-6">
                      {Object.entries({
                        "Programming Languages": skills.programming,
                        "Web Technologies": skills.web,
                        "AI & Machine Learning": skills.aiMl,
                        "ML Libraries": skills.mlLibraries,
                        "Backend & APIs": skills.backend,
                        "Databases": skills.databases,
                        "Developer Tools": skills.tools,
                      }).map(([category, categorySkills]) => (
                        <div key={category}>
                          <h4 className="font-medium text-primary-text mb-3 flex items-center gap-2">
                            <Code className="w-4 h-4" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                            {category}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {categorySkills.map((skill) => (
                              <Badge key={skill.name} variant="primary" size="sm">{skill.name}</Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                      <div>
                        <h4 className="font-medium text-primary-text mb-3 flex items-center gap-2">
                          <Brain className="w-4 h-4" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />
                          Currently Exploring
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {skills.exploring.map((skill) => (
                            <Badge key={skill} variant="secondary" size="sm">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "experience" && (
                    <div className="space-y-6">
                      {experience.map((exp) => (
                        <div key={exp.title} className="p-4 rounded-xl glass">
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div>
                              <h4 className="font-heading text-lg font-semibold text-primary-text">{exp.title}</h4>
                              <p className="text-muted-text text-sm">{exp.duration} • {exp.type}</p>
                            </div>
                            <Briefcase className="w-6 h-6" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />
                          </div>
                          <ul className="space-y-2">
                            {exp.responsibilities.map((resp, i) => (
                              <li key={i} className="flex items-center gap-2 text-muted-text text-sm">
                                <CheckCircle className="w-4 h-4" stroke="var(--icon-green)" fill="none" strokeWidth={2} />
                                {resp}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {activePreviewTab === "projects" && (
                    <div className="space-y-4">
                      {projects.map((project) => (
                        <div key={project.id} className="p-4 rounded-xl glass">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div>
                              <h4 className="font-heading text-lg font-semibold text-primary-text">{project.name}</h4>
                              <p className="text-muted-text text-sm">{project.category}</p>
                            </div>
                            <Badge variant={project.status === "completed" ? "primary" : "secondary"} size="sm">
                              {project.status === "completed" && "✓ Completed"}
                              {project.status === "in-development" && "🚧 In Development"}
                            </Badge>
                          </div>
                          <p className="text-muted-text text-sm mb-3 line-clamp-2">{project.description.split("\n\n")[0]}</p>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.slice(0, 5).map((tech) => (
                              <Badge key={tech} variant="outline" size="sm">{tech}</Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activePreviewTab === "education" && (
                    <div className="space-y-4">
                      {education.map((edu) => (
                        <div key={edu.degree} className="p-4 rounded-xl glass">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0">
                              <AssetIcon src={institutionLogos[edu.institution] || "/icons/concepts/graduation-cap.svg"} size={36} />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-heading text-lg font-semibold text-primary-text">{edu.degree}</h4>
                              <p className="text-muted-text">{edu.institution}</p>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {edu.cgpa && <Badge variant="primary" size="sm">CGPA: {edu.cgpa}</Badge>}
                                {edu.percentage && <Badge variant="secondary" size="sm">{edu.percentage}</Badge>}
                                {edu.duration && <Badge variant="outline" size="sm">{edu.duration}</Badge>}
                                {edu.currentYear && <Badge variant="primary" size="sm">{edu.currentYear}</Badge>}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {showPreview && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowPreview(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-primary-bg rounded-2xl overflow-hidden glass-strong"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-heading text-lg font-semibold text-primary-text">Resume Preview</h3>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Download className="w-4 h-4" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />}
                  onClick={handleDownload}
                >
                  Download
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPreview(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>
            </div>
            <div className="h-[calc(90vh-80px)]">
              <iframe
                ref={pdfRef}
                src={personalInfo.resumeUrl}
                className="w-full h-full border-0"
                title="Devendra Kumar Resume"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}