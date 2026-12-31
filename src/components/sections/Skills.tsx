"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AssetIcon } from "@/components/ui/AssetIcon";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/Card";
import { skills } from "@/config/portfolio";

const categoryIcons: Record<string, string> = {
  All: "layers",
  Programming: "code",
  Web: "globe",
  "AI/ML": "brain",
  "ML Libraries": "layers",
  Backend: "server",
  Database: "database",
  Tools: "wrench",
};

const techLogos: Record<string, string> = {
  Python: "/icons/technologies/python.svg",
  C: "/icons/technologies/c.svg",
  HTML: "/icons/technologies/html5.svg",
  CSS: "/icons/technologies/css3.svg",
  NumPy: "/icons/technologies/numpy.svg",
  Pandas: "/icons/technologies/pandas.svg",
  "Scikit-learn": "/icons/technologies/sklearn.svg",
  Matplotlib: "/icons/technologies/matplotlib.svg",
  PyTorch: "/icons/technologies/pytorch.svg",
  FastAPI: "/icons/technologies/fastapi.svg",
  PostgreSQL: "/icons/technologies/postgresql.svg",
  Git: "/icons/technologies/git.svg",
  GitHub: "/icons/technologies/github.svg",
  "VS Code": "/icons/technologies/vscode.svg",
  "Google Colab": "/icons/technologies/colab.svg",
  "Jupyter Notebook": "/icons/technologies/jupyter.svg",
  Docker: "/icons/technologies/docker.svg",
  Kaggle: "/icons/technologies/kaggle.svg",
};

const conceptIcons: Record<string, string> = {
  SQL: "database",
  Seaborn: "chart-scatter",
  Librosa: "music",
  Joblib: "package",
  "REST APIs": "server",
  Uvicorn: "terminal",
  pgAdmin: "monitor",
  "ML Model Integration": "cpu",
  "Supervised Learning": "brain",
  "Unsupervised Learning": "network",
  Regression: "trending-up",
  Classification: "git-branch",
  "Decision Trees": "git-fork",
  "Random Forest": "trees",
  "Logistic Regression": "function",
  "Anomaly Detection": "warning",
  "Feature Engineering": "sliders",
  "Exploratory Data Analysis": "chart",
  "Data Preprocessing": "filter",
  "Model Evaluation": "clipboard-check",
  "Machine Learning Pipelines": "workflow",
  "Deep Learning": "network",
  "Neural Networks": "brain-circuit",
  "Generative AI": "sparkles",
  "Large Language Models": "book-open",
  "Agentic AI": "bot",
  "Multi-Agent Systems": "users",
  MLOps: "workflow",
  "Cloud Computing": "cloud",
};

function TechLogo({ name, size = 20 }: { name: string; size?: number }) {
  const src = techLogos[name];
  return <span className="inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}><AssetIcon src={src} name={conceptIcons[name] ?? "code"} size={size} /></span>;
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const carouselRef = useRef<HTMLDivElement>(null);

  const allSkills = [
    ...skills.programming,
    ...skills.web,
    ...skills.aiMl,
    ...skills.mlLibraries,
    ...skills.backend,
    ...skills.databases,
    ...skills.tools,
  ];

  const categories = ["All", "Programming", "Web", "AI/ML", "ML Libraries", "Backend", "Database", "Tools"];

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 300;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="skills-heading"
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
            Technical Skills
          </span>
          <h2 id="skills-heading" className="section-heading gradient-text mb-6">
            Technologies & Tools
          </h2>
          <p className="section-subheading mx-auto">
            Proficient in modern AI/ML stack with hands-on experience in building production-ready systems.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Skill categories"
        >
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              aria-controls={`panel-${category}`}
              id={`tab-${category}`}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300",
                activeCategory === category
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
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            id={`panel-${activeCategory}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory}`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12 items-start">
              {Object.entries({
                "AI & Machine Learning": skills.aiMl,
                "Programming Languages": skills.programming,
                "Web Technologies": skills.web,
                "Databases": skills.databases,
                "ML & Data Science Libraries": skills.mlLibraries,
                "Backend & APIs": skills.backend,
                "Developer Tools": skills.tools,
              }).map(([categoryName, categorySkills]) => (
                activeCategory === "All" || activeCategory === categorySkills[0]?.category ? (
                  <motion.div
                    key={categoryName}
                    className={activeCategory !== "All" || categoryName === "AI & Machine Learning" ? "sm:col-span-2 lg:col-span-3" : ""}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    <Card variant="glass-strong" hover className="h-auto" padding="sm">
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center">
                            <AssetIcon name={categoryIcons[categorySkills[0]?.category] ?? "code"} size={26} />
                          </div>
                          <h3 className="font-heading text-lg font-semibold text-primary-text">{categoryName}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {categorySkills.map((skill, index) => (
                            <motion.span
                              key={skill.name}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              transition={{ delay: index * 0.03 }}
                              className="group relative inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-sm font-medium text-primary-text hover:border-primary-accent/50 hover:bg-secondary-bg transition-all cursor-default"
                            >
                              <TechLogo name={skill.name} size={22} />
                              {skill.name}
                            </motion.span>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ) : null
              ))}
            </div>

            {activeCategory === "All" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                className="mb-12"
              >
                <Card variant="glass-strong" hover>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center">
                        <AssetIcon name="microscope" size={26} />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-primary-text">Currently Exploring</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.exploring.map((skill, index) => (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{ delay: index * 0.03 }}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-text hover:text-primary-accent hover:border-primary-accent/50 transition-all cursor-default"
                        >
                          <TechLogo name={skill} size={20} />
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeCategory === "All" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
                className="relative"
              >
                <h3 className="font-heading text-xl font-semibold text-primary-text mb-6 text-center">
                  Technology Carousel
                </h3>
                <div className="relative">
                  <button
                    onClick={() => scrollCarousel("left")}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-2 rounded-full glass hover:bg-secondary-bg transition-colors hidden sm:flex"
                    aria-label="Scroll left"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div
                    ref={carouselRef}
                    className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
                  >
                    {allSkills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -8, scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ delay: index * 0.02 }}
                        className="flex-shrink-0 group relative"
                      >
                        <div className="w-32 min-h-32 h-full rounded-2xl glass flex flex-col items-center justify-center gap-2 p-3 text-center hover:border-primary-accent/50 hover:bg-secondary-bg transition-all duration-300">
                          <TechLogo name={skill.name} size={44} />
                          <span className="text-xs font-medium text-primary-text leading-tight">{skill.name}</span>
                          <span className="text-[10px] text-muted-text capitalize">{skill.category.toLowerCase()}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <button
                    onClick={() => scrollCarousel("right")}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-2 rounded-full glass hover:bg-secondary-bg transition-colors hidden sm:flex"
                    aria-label="Scroll right"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}