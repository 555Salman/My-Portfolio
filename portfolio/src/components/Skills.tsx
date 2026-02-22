"use client";

import { motion } from "framer-motion";
import {
  SiJavascript, SiTypescript, SiPython, SiPhp, SiDart,
  SiReact, SiNextdotjs, SiFastapi, SiFlutter, SiTailwindcss, SiBootstrap, SiHtml5, SiCss3,
  SiGit, SiIntellijidea, SiPostman, SiFigma, SiDocker,
  SiPostgresql, SiMysql, SiMongodb, SiApachecouchdb, SiGooglecolab, SiWireshark,
} from "react-icons/si";
import { FaJava, FaDatabase, FaNodeJs } from "react-icons/fa";
import { TbBrandCpp, TbMathFunction, TbBrandVscode } from "react-icons/tb";
import SectionHeading from "./SectionHeading";

import { useTheme } from "@/hooks/useTheme";

const iconMap: Record<string, { icon: React.ComponentType<{ size?: number; className?: string }>; color: string; darkColor?: string }> = {
  java: { icon: FaJava, color: "#ED8B00" },
  python: { icon: SiPython, color: "#3776AB" },
  javascript: { icon: SiJavascript, color: "#c4950a", darkColor: "#F7DF1E" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  php: { icon: SiPhp, color: "#777BB4" },
  database: { icon: FaDatabase, color: "#336791" },
  cplusplus: { icon: TbBrandCpp, color: "#00599C" },
  dart: { icon: SiDart, color: "#0175C2" },
  matlab: { icon: TbMathFunction, color: "#E16737" },
  react: { icon: SiReact, color: "#0284c7", darkColor: "#61DAFB" },
  nextjs: { icon: SiNextdotjs, color: "#000000", darkColor: "#ffffff" },
  nodejs: { icon: FaNodeJs, color: "#339933" },
  fastapi: { icon: SiFastapi, color: "#009688" },
  flutter: { icon: SiFlutter, color: "#02569B" },
  tailwindcss: { icon: SiTailwindcss, color: "#06B6D4" },
  bootstrap: { icon: SiBootstrap, color: "#7952B3" },
  html5: { icon: SiHtml5, color: "#E34F26" },
  css3: { icon: SiCss3, color: "#1572B6" },
  git: { icon: SiGit, color: "#F05032" },
  vscode: { icon: TbBrandVscode, color: "#007ACC" },
  intellij: { icon: SiIntellijidea, color: "#000000", darkColor: "#ffffff" },
  postman: { icon: SiPostman, color: "#FF6C37" },
  figma: { icon: SiFigma, color: "#F24E1E" },
  docker: { icon: SiDocker, color: "#2496ED" },
  colab: { icon: SiGooglecolab, color: "#F9AB00" },
  wireshark: { icon: SiWireshark, color: "#1679A7" },
  postgresql: { icon: SiPostgresql, color: "#4169E1" },
  mysql: { icon: SiMysql, color: "#4479A1" },
  mongodb: { icon: SiMongodb, color: "#47A248" },
  couchdb: { icon: SiApachecouchdb, color: "#E42528" },
};

import { skills } from "@/data/portfolio";

const categories = [
  { key: "languages" as const, title: "Languages", items: skills.languages },
  { key: "frameworks" as const, title: "Frameworks & Technologies", items: skills.frameworks },
  { key: "tools" as const, title: "Tools & Platforms", items: skills.tools },
  { key: "databases" as const, title: "Databases", items: skills.databases },
];

export default function Skills() {
  const { isDark } = useTheme();
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills & Tech Stack"
          subtitle="Technologies I work with"
        />

        <div className="space-y-10">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: catIndex * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-foreground/80">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {category.items.map((skill, index) => {
                  const entry = iconMap[skill.icon] || { icon: FaDatabase, color: "#6366f1" };
                  const Icon = entry.icon;
                  const iconColor = isDark && entry.darkColor ? entry.darkColor : entry.color;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="flex flex-col items-center gap-2 p-4 bg-card rounded-xl border border-card-border hover:border-primary/30 hover:shadow-md transition-all duration-300 cursor-default"
                    >
                      <span style={{ color: iconColor }} className="transition-colors duration-300">
                        <Icon size={32} />
                      </span>
                      <span className="text-xs font-medium text-center text-foreground/70">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
