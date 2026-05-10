"use client";

import { motion } from "framer-motion";

const roles = [
  "Backend Developer",
  "Linux & Server Systems",
  "Self-Hosted Infrastructure",
  "Python & FastAPI",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,145,94,0.06)_0%,_transparent_60%)]" />

      <div className="relative max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-accent text-sm font-medium tracking-widest uppercase mb-6"
        >
          Portföy
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Sami Küçükoğlu
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {roles.map((role, i) => (
            <span
              key={i}
              className="px-3 py-1.5 text-xs font-medium rounded-full bg-surface border border-border text-muted"
            >
              {role}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-muted text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10"
        >
          Linux, backend sistemleri, self-hosted servisler ve performans odaklı
          yazılım geliştirme üzerine çalışan bir geliştirici.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <a
            href="#projeler"
            className="px-6 py-2.5 text-sm font-medium rounded-lg bg-accent text-background hover:bg-accent-light transition-colors duration-200"
          >
            Projeler
          </a>
          <a
            href="#iletisim"
            className="px-6 py-2.5 text-sm font-medium rounded-lg border border-border text-foreground hover:bg-surface transition-colors duration-200"
          >
            İletişim
          </a>
          <a
            href="https://github.com/kucukoglusami"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 text-sm font-medium rounded-lg border border-border text-foreground hover:bg-surface transition-colors duration-200"
          >
            GitHub
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border-2 border-border flex justify-center pt-1.5"
          >
            <div className="w-1 h-1.5 rounded-full bg-muted" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
