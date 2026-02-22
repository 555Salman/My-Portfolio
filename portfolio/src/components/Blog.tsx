"use client";

import { motion } from "framer-motion";
import { FiClock, FiArrowRight } from "react-icons/fi";
import { blogPosts } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Blog() {
  return (
    <section id="blog" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Blog"
          subtitle="Thoughts, learnings, and insights"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group bg-card rounded-2xl border border-card-border overflow-hidden hover:border-primary/30 hover:shadow-xl transition-all duration-300"
            >
              {/* Colored top bar */}
              <div className="h-1.5 bg-gradient-to-r from-primary to-primary-light" />

              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-muted mb-3">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1">
                    <FiClock size={12} />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-primary/5 text-primary text-xs font-medium rounded-full border border-primary/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read more */}
                <a
                  href={post.slug}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors group/link"
                >
                  Read More
                  <FiArrowRight
                    size={14}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
