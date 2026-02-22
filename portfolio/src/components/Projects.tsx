"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub, FiFolder } from "react-icons/fi";
import { projects } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const cardAccents = [
  { from: "from-blue-500/20", to: "to-cyan-500/20", border: "hover:border-blue-400/40", text: "group-hover:text-blue-500" },
  { from: "from-purple-500/20", to: "to-pink-500/20", border: "hover:border-purple-400/40", text: "group-hover:text-purple-500" },
  { from: "from-emerald-500/20", to: "to-teal-500/20", border: "hover:border-emerald-400/40", text: "group-hover:text-emerald-500" },
  { from: "from-orange-500/20", to: "to-amber-500/20", border: "hover:border-orange-400/40", text: "group-hover:text-orange-500" },
  { from: "from-rose-500/20", to: "to-red-500/20", border: "hover:border-rose-400/40", text: "group-hover:text-rose-500" },
  { from: "from-indigo-500/20", to: "to-violet-500/20", border: "hover:border-indigo-400/40", text: "group-hover:text-indigo-500" },
  { from: "from-sky-500/20", to: "to-blue-500/20", border: "hover:border-sky-400/40", text: "group-hover:text-sky-500" },
  { from: "from-lime-500/20", to: "to-green-500/20", border: "hover:border-lime-400/40", text: "group-hover:text-lime-600" },
];

// Curated filter tags
const filterTags = [
  "All",
  ...Array.from(new Set(projects.flatMap((p) => p.techStack))).filter((t) =>
    ["Python", "React", "JavaScript", "Java", "PHP", "Embedded Systems", "IoT"].includes(t)
  ),
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const featured = projects.filter((p) => p.featured);
  const isFiltering = activeFilter !== "All";

  const filtered = useMemo(() => {
    if (!isFiltering) return showAll ? projects : featured;
    return projects.filter((p) => p.techStack.includes(activeFilter));
  }, [activeFilter, showAll, isFiltering, featured]);

  return (
    <section id="projects" className="py-20 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="My Projects" subtitle="Some things I've built" />

        {/* Tech filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap gap-2 justify-center mb-8"
        >
          {filterTags.map((tag) => (
            <button
              key={tag}
              onClick={() => { setActiveFilter(tag); setShowAll(false); }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeFilter === tag
                  ? "bg-primary text-white border-primary shadow-sm shadow-primary/20"
                  : "bg-card text-foreground/70 border-card-border hover:border-primary/40 hover:text-primary"
              }`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const accent = cardAccents[projects.indexOf(project) % cardAccents.length];
              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={`group bg-card rounded-2xl border border-card-border overflow-hidden ${accent.border} hover:shadow-xl transition-all duration-300`}
                >
                  {/* Card header */}
                  <div className={`h-48 bg-linear-to-br ${accent.from} ${accent.to} flex items-center justify-center relative overflow-hidden`}>
                    {project.image ? (
                      <>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                      </>
                    ) : (
                      <>
                        <div className={`absolute inset-0 bg-linear-to-br ${accent.from} ${accent.to} opacity-0 group-hover:opacity-60 transition-opacity duration-300`} />
                        <FiFolder size={48} className="text-foreground/15 group-hover:text-foreground/30 transition-colors duration-300" />
                      </>
                    )}
                    {project.featured && (
                      <span className="absolute top-3 right-3 px-2 py-1 bg-primary/90 text-white text-xs font-medium rounded-full">
                        Featured
                      </span>
                    )}
                    <span className="absolute top-3 left-3 px-2 py-1 bg-foreground/10 text-foreground/60 text-xs font-medium rounded-full backdrop-blur-sm">
                      {project.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className={`text-2xl font-bold mb-2 ${accent.text} transition-colors`}>
                      {project.title}
                    </h3>
                    <p className="text-muted text-base leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tech tags — clickable to filter */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          onClick={() => setActiveFilter(tech === activeFilter ? "All" : tech)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-full border cursor-pointer transition-all duration-150 ${
                            tech === activeFilter
                              ? "bg-primary text-white border-primary"
                              : "bg-primary/5 text-primary border-primary/10 hover:bg-primary/15"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors">
                          <FiExternalLink size={15} /> Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-sm font-medium text-foreground/60 hover:text-primary transition-colors">
                          <FiGithub size={15} /> Source Code
                        </a>
                      )}
                      {!project.liveUrl && !project.githubUrl && (
                        <span className="text-xs text-muted italic">Links coming soon</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Show more / less — only in "All" mode */}
        {!isFiltering && projects.length > featured.length && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 border border-card-border text-foreground rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300"
            >
              {showAll ? "Show Less" : `Show All Projects (${projects.length})`}
            </button>
          </motion.div>
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted py-10"
          >
            No projects found for &quot;{activeFilter}&quot;.
          </motion.p>
        )}
      </div>
    </section>
  );
}
