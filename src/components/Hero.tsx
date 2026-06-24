"use client";

import { motion } from "framer-motion";
import { ArrowDownToLine, Mail, MapPin, Github, Linkedin, Code2, Database, Wrench } from "lucide-react";
import { profile, skillGroups, experience, education } from "@/lib/data";

const techStack = [
  { label: "Python", color: "bg-accent/10 text-accent border-accent/20" },
  { label: "Django", color: "bg-accent-2/10 text-accent-2 border-accent-2/20" },
  { label: "REST APIs", color: "bg-accent/10 text-accent border-accent/20" },
  { label: "MySQL", color: "bg-gold/10 text-gold border-gold/20" },
  { label: "Git", color: "bg-accent-2/10 text-accent-2 border-accent-2/20" },
  { label: "Postman", color: "bg-gold/10 text-gold border-gold/20" },
];

const stats = [
  { label: "Internship", value: experience[0].duration, sub: experience[0].role },
  { label: "CGPA", value: `${education.cgpa}/${education.scale}`, sub: education.degree },
  { label: "Skills", value: `${skillGroups.reduce((acc, g) => acc + g.skills.length, 0)}+`, sub: "Technologies" },
];

const iconMap: Record<string, React.ReactNode> = {
  Backend: <Code2 size={14} />,
  Database: <Database size={14} />,
  Tools: <Wrench size={14} />,
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Ambient gradient backdrop */}
      <div className="absolute inset-0 bg-grid-glow" />
      <div className="absolute inset-0 bg-[linear-gradient(transparent,transparent,rgba(26,26,46,0.95))]" />
      <div
        aria-hidden
        className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-3xl animate-float"
      />
      <div
        aria-hidden
        className="absolute right-0 top-10 h-96 w-96 rounded-full bg-accent-2/10 blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">

          {/* ── Left column ── */}
          <div>
            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-xs text-muted"
            >
              <MapPin size={11} className="text-accent-2" />
              {profile.location}
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient">{profile.name}</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-3 font-mono text-xl text-accent sm:text-2xl"
            >
              {profile.title}
            </motion.p>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            {/* Tech stack chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="mt-7 flex flex-wrap gap-2"
            >
              {techStack.map((t) => (
                <span
                  key={t.label}
                  className={`inline-flex items-center rounded-lg border px-3 py-1 font-mono text-xs font-medium ${t.color}`}
                >
                  {t.label}
                </span>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={profile.resumeUrl}
                download
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                <ArrowDownToLine size={16} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border-light px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Mail size={16} />
                Contact Me
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="mt-6 flex items-center gap-4"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-faint transition-colors hover:text-ink"
              >
                <Github size={16} />
                GitHub
              </a>
              <span className="text-border-light">|</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-faint transition-colors hover:text-ink"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <span className="text-border-light">|</span>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-faint transition-colors hover:text-ink"
              >
                {profile.email}
              </a>
            </motion.div>
          </div>

          {/* ── Right column ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass rounded-2xl p-4 text-center"
                >
                  <p className="font-display text-2xl font-semibold text-ink">{s.value}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-accent">{s.label}</p>
                  <p className="mt-1 text-[10px] leading-tight text-faint">{s.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Skills breakdown card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="glass rounded-2xl p-5"
            >
              <p className="mb-4 font-mono text-xs text-faint">{"// skill breakdown"}</p>
              <div className="space-y-4">
                {skillGroups.slice(0, 4).map((group) => (
                  <div key={group.label}>
                    <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] text-accent-2">
                      {iconMap[group.label] ?? <Code2 size={14} />}
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-border bg-surface/60 px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Current role card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="glass rounded-2xl p-5"
            >
              <p className="mb-3 font-mono text-xs text-faint">{"// current role"}</p>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-ink">{experience[0].role}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted">{experience[0].company}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-2/30 bg-accent-2/10 px-2.5 py-1 font-mono text-[10px] text-accent-2">
                  <span className="h-1.5 w-1.5 animate-ping rounded-full bg-accent-2" />
                  Active
                </span>
              </div>
              <p className="mt-2 font-mono text-xs text-faint">{experience[0].period}</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
