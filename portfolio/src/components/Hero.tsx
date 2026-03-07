"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { FiArrowDown, FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";
import { personalInfo } from "@/data/portfolio";

const typingTexts = [
  "Building Scalable & Smart Solutions",
  "Code. Create. Innovate.",
  "Driven by Logic, Powered by Innovation",
  "Transforming Ideas into Elegant Code",
];

// Stagger container for text children
const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % typingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-primary/5" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">

          {/* Text content — staggered */}
          <motion.div
            className="flex-1 text-center md:text-left"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-block mb-6 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight"
            >
              Hi, I&apos;m{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-primary-light">
                Salman
              </span>
            </motion.h1>

            {/* Typing animation tagline */}
            <motion.div variants={fadeUp} className="mb-4">
              <span className="text-xl sm:text-2xl text-muted block mb-1">Software Engineer</span>
              <div className="h-8 sm:h-9 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={textIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="text-xl sm:text-2xl text-primary font-medium absolute inset-0"
                  >
                    {typingTexts[textIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-lg text-muted/70 max-w-lg mb-10"
            >
              {personalInfo.shortBio}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center md:items-start gap-4 mb-8"
            >
              <a
                href="#projects"
                className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border border-card-border text-foreground rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300 hover:-translate-y-0.5"
              >
                Contact Me
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-3 border border-card-border text-foreground rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300 hover:-translate-y-0.5"
              >
                <FiDownload size={16} />
                Resume
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center md:justify-start gap-4"
            >
              {personalInfo.social.github && (
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full text-muted hover:text-primary hover:bg-primary/5 transition-all duration-300"
                  aria-label="GitHub"
                >
                  <FiGithub size={22} />
                </a>
              )}
              {personalInfo.social.linkedin && (
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full text-muted hover:text-primary hover:bg-primary/5 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin size={22} />
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* Profile Photo with skeleton loader */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="shrink-0"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80">
              {/* Gradient ring */}
              <div className="absolute inset-0 rounded-full bg-linear-to-br from-primary to-primary-light p-1">
                <div className="w-full h-full rounded-full bg-background p-1 relative overflow-hidden">
                  {/* Shimmer skeleton */}
                  {!imageLoaded && (
                    <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse" />
                  )}
                  <Image
                    src="/profile.jpeg"
                    alt="Mumeen Mohamed Salman"
                    fill
                    priority
                    sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, 320px"
                    onLoad={() => setImageLoaded(true)}
                    className={`rounded-full object-cover transition-opacity duration-500 ${
                      imageLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-primary/10 rounded-full blur-xl" />
              <div className="absolute -top-2 -left-2 w-16 h-16 bg-primary-light/10 rounded-full blur-xl" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted/50 hover:text-primary transition-colors"
          >
            <span className="text-xs">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <FiArrowDown size={18} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
