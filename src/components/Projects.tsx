"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Sparkles } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { project } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          endpoint="GET /projects/featured"
          title="Featured project"
          description="Where backend logic met machine learning — built end-to-end as a final year project."
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="glass mt-12 overflow-hidden rounded-3xl shadow-glass"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr]">
            {/* Visual / preview side */}
            <div className="relative flex min-h-[280px] flex-col justify-between bg-gradient-to-br from-accent/15 via-surface to-surface p-8">
              <div className="flex items-center gap-2 font-mono text-xs text-accent-2">
                <Sparkles size={14} />
                ACADEMIC PROJECT
              </div>
              <div>
                <p className="font-mono text-[12px] text-faint">model.predict(face_frame)</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["😀 Happy", "😐 Neutral", "😢 Sad"].map((emo) => (
                    <span
                      key={emo}
                      className="rounded-lg border border-border bg-bg/60 px-3 py-1.5 text-xs text-muted"
                    >
                      {emo}
                    </span>
                  ))}
                </div>
                <div className="mt-3 h-px w-full bg-border" />
                <p className="mt-3 font-mono text-[12px] text-accent-2">
                  → recommended_playlist: &quot;Upbeat Mix&quot;
                </p>
              </div>
            </div>

            {/* Content side */}
            <div className="p-8">
              <h3 className="font-display text-2xl font-semibold text-ink">
                {project.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted">
                {project.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-[14px] leading-relaxed text-muted">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2">
                {project.features.map((f, i) => (
                  <li key={i} className="flex gap-3 text-[13.5px] text-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={project.githubUrl}
                  className="inline-flex items-center gap-2 rounded-xl border border-border-light px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Github size={16} />
                  GitHub
                </a>
                <a
                  href={project.demoUrl}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
