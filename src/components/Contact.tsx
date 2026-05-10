"use client";

import { motion } from "framer-motion";

const contacts = [
  {
    label: "E-posta",
    value: "kucukoglu925@gmail.com",
    href: "mailto:kucukoglu925@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/kucukoglusami",
    href: "https://github.com/kucukoglusami",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/kucukoglusami",
    href: "https://linkedin.com/in/kucukoglusami",
  },
];

export default function Contact() {
  return (
    <section id="iletisim" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-2">İletişim</h2>
          <div className="w-12 h-0.5 bg-accent mb-4" />
          <p className="text-muted text-sm mb-8">
            Bir proje fikriniz mi var ya da sadece merhaba demek mi
            istiyorsunuz? Bana ulaşmaktan çekinmeyin.
          </p>
        </motion.div>

        <div className="space-y-3">
          {contacts.map((contact, i) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="group flex items-center justify-between p-4 rounded-xl bg-surface border border-border hover:border-accent/30 transition-all duration-300"
            >
              <div>
                <p className="text-xs text-muted mb-1">{contact.label}</p>
                <p className="text-sm text-foreground group-hover:text-accent transition-colors duration-200">
                  {contact.value}
                </p>
              </div>
              <svg
                className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-1 transition-all duration-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
