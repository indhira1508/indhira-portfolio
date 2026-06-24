"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { profile } from "@/lib/data";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to an email service (e.g. Formspree, Resend) in production.
    setStatus("sent");
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          endpoint="POST /contact"
          title="Let's build something reliable"
          description="Open to backend developer roles and freelance API work. Reach out directly or send a message below."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass flex flex-col justify-between rounded-2xl p-7 shadow-glass"
          >
            <div className="space-y-5">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <Mail size={16} />
                </span>
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <Phone size={16} />
                </span>
                {profile.phone}
              </a>
              <div className="flex items-center gap-3 text-sm text-muted">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <MapPin size={16} />
                </span>
                {profile.location}
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <a
                href={profile.github}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-light text-ink transition-colors hover:border-accent hover:text-accent"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-light text-ink transition-colors hover:border-accent hover:text-accent"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-2xl p-7 shadow-glass"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="font-mono text-xs text-muted">
                  name
                </label>
                <input
                  id="name"
                  required
                  type="text"
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-accent"
                />
              </div>
              <div>
                <label htmlFor="email" className="font-mono text-xs text-muted">
                  email
                </label>
                <input
                  id="email"
                  required
                  type="email"
                  placeholder="you@email.com"
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-accent"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="font-mono text-xs text-muted">
                message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                placeholder="Tell me about the role or project..."
                className="mt-1.5 w-full resize-none rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-accent"
              />
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <Send size={16} />
              Send message
            </button>

            {status === "sent" && (
              <p className="mt-3 font-mono text-xs text-accent-2">
                201 Created — message queued. I&apos;ll reply by email shortly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
