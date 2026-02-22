"use client";

import { useState, useEffect, FormEvent } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiSend, FiCheck, FiGithub, FiLinkedin, FiCopy } from "react-icons/fi";
import { personalInfo } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Toast from "./Toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: "success" | "error" }>({
    visible: false,
    message: "",
    type: "success",
  });
  const [copied, setCopied] = useState(false);

  // Auto-dismiss toast after 4s
  useEffect(() => {
    if (toast.visible) {
      const t = setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 4000);
      return () => clearTimeout(t);
    }
  }, [toast.visible]);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ visible: true, message, type });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `Portfolio Contact from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
          botcheck: "",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
        showToast("Message sent! I'll get back to you soon.", "success");
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("idle");
        showToast("Failed to send. Please try again.", "error");
      }
    } catch {
      setStatus("idle");
      showToast("Something went wrong. Please try again.", "error");
    }
  };

  const socialLinks = [
    { icon: FiGithub, href: personalInfo.social.github, label: "GitHub" },
    { icon: FiLinkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
  ];

  return (
    <section id="contact" className="py-20 bg-secondary/50">
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a question or want to work together?"
        />

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-lg text-foreground/70 leading-relaxed">
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision. Feel free to reach out!
            </p>

            <div className="space-y-4">
              {/* Email with copy button */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  <FiMail size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted">Email</p>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-base font-medium hover:text-primary transition-colors truncate"
                    >
                      {personalInfo.email}
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="shrink-0 p-1 rounded text-muted hover:text-primary transition-colors"
                      aria-label="Copy email"
                      title="Copy email address"
                    >
                      {copied ? (
                        <FiCheck size={14} className="text-green-500" />
                      ) : (
                        <FiCopy size={14} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  <FiMapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted">Location</p>
                  <p className="text-base font-medium">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card rounded-xl border border-card-border text-muted hover:text-primary hover:border-primary/30 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label htmlFor="name" className="block text-base font-medium mb-1.5">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-card border border-card-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-base font-medium mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-card border border-card-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-base font-medium mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-3 bg-card border border-card-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                placeholder="Your message..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/25"
            >
              {status === "idle" && (
                <>
                  <FiSend size={16} />
                  Send Message
                </>
              )}
              {status === "sending" && "Sending..."}
              {status === "sent" && (
                <>
                  <FiCheck size={16} />
                  Message Sent!
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
