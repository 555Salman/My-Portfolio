"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiBookOpen, FiAward, FiDownload, FiSearch } from "react-icons/fi";
import { experience, education, certifications, research, extracurricular, personalInfo } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

type TimelineItem = {
  title: string;
  company: string;
  period: string;
  description: string;
  type: "work" | "education";
};

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const Icon = item.type === "work" ? FiBriefcase : FiBookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="relative pl-10 pb-8 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-[15px] top-0 bottom-0 w-px bg-card-border" />

      {/* Timeline dot */}
      <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
        <Icon size={14} className="text-primary" />
      </div>

      {/* Card */}
      <div className="bg-card rounded-xl border border-card-border p-5 hover:border-primary/20 hover:shadow-md transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
          <h3 className="text-xl font-bold">{item.title}</h3>
          <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full w-fit">
            {item.period}
          </span>
        </div>
        <p className="text-base font-medium text-muted mb-2">{item.company}</p>
        {item.description && (
          <p className="text-base text-foreground/70 leading-relaxed">
            {item.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const allItems: TimelineItem[] = [...experience, ...education];

  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Experience & Education"
          subtitle="My professional journey"
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Timeline */}
          <div>
            {allItems.map((item, index) => (
              <TimelineCard key={item.title} item={item} index={index} />
            ))}
          </div>

          {/* Right column: Research, Certifications, Extracurricular, Resume */}
          <div className="space-y-6">
            {/* Research */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FiSearch className="text-primary" />
                Research
              </h3>
              <div className="p-4 bg-card rounded-xl border border-card-border hover:border-primary/20 transition-all duration-300">
                <p className="font-medium text-sm">{research.title}</p>
                <p className="text-xs text-muted mt-1">{research.period}</p>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FiAward className="text-primary" />
                Certifications
              </h3>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="p-4 bg-card rounded-xl border border-card-border hover:border-primary/20 transition-all duration-300"
                  >
                    <p className="font-medium text-sm">{cert.title}</p>
                    <p className="text-xs text-muted mt-1">
                      {cert.issuer} &middot; {cert.year}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Extracurricular */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FiBriefcase className="text-primary" />
                Extracurricular
              </h3>
              <div className="space-y-2">
                {extracurricular.map((item) => (
                  <div
                    key={item}
                    className="p-4 bg-card rounded-xl border border-card-border hover:border-primary/20 transition-all duration-300"
                  >
                    <p className="text-sm font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Download Resume */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                <FiDownload size={18} />
                Download Resume
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
