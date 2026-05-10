export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Sami Küçükoğlu
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/kucukoglusami"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/kucukoglusami"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:kucukoglu925@gmail.com"
            className="text-xs text-muted hover:text-foreground transition-colors"
          >
            E-posta
          </a>
        </div>
      </div>
    </footer>
  );
}
