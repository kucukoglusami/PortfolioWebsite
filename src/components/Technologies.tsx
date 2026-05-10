"use client";

import { motion } from "framer-motion";

const technologies = [
  { name: "Python", category: "Dil" },
  { name: "FastAPI", category: "Framework" },
  { name: "C#", category: "Dil" },
  { name: "TypeScript", category: "Dil" },
  { name: "Next.js", category: "Framework" },
  { name: "Docker", category: "DevOps" },
  { name: "Linux", category: "Sistem" },
  { name: "PostgreSQL", category: "Veritabanı" },
  { name: "Redis", category: "Veritabanı" },
  { name: "Nginx", category: "Sunucu" },
];

export default function Technologies() {
  return (
    <section id="teknolojiler" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-2">Teknolojiler</h2>
          <div className="w-12 h-0.5 bg-accent mb-8" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="group relative p-4 rounded-xl bg-surface border border-border hover:border-accent/30 transition-all duration-300"
            >
              <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors duration-200">
                {tech.name}
              </p>
              <p className="text-xs text-muted mt-1">{tech.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
