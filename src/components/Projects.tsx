"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Nexus",
    description:
      "Merkezi yönetim paneli ve API gateway. Mikroservis mimarisinde çalışan servislerin tek noktadan yönetilmesini sağlar.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    github: "https://github.com/kucukoglusami",
  },
  {
    title: "Self-hosted Monitoring",
    description:
      "Sunucu metriklerini toplayan, analiz eden ve anlık bildirimler gönderen self-hosted izleme sistemi.",
    tech: ["Python", "Redis", "Docker", "Linux"],
    github: "https://github.com/kucukoglusami",
  },
  {
    title: "FastAPI Service Stack",
    description:
      "Modüler ve ölçeklenebilir backend servisleri için hazırlanmış FastAPI tabanlı şablon ve altyapı.",
    tech: ["FastAPI", "PostgreSQL", "Docker", "Nginx"],
    github: "https://github.com/kucukoglusami",
  },
  {
    title: "Automation System",
    description:
      "Sunucu kurulumu, deployment ve bakım süreçlerini otomatikleştiren script ve araç koleksiyonu.",
    tech: ["Python", "Linux", "Docker", "Nginx"],
    github: "https://github.com/kucukoglusami",
  },
];

export default function Projects() {
  return (
    <section id="projeler" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-2">Projeler</h2>
          <div className="w-12 h-0.5 bg-accent mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group p-6 rounded-xl bg-surface border border-border hover:border-accent/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors duration-200">
                  {project.title}
                </h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-accent transition-colors duration-200"
                  aria-label={`${project.title} GitHub`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>

              <p className="text-sm text-muted leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs rounded bg-surface-light text-muted border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
