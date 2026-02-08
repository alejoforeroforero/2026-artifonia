import { siteConfig, footerContent } from "@/lib/content";

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="font-serif text-lg">{siteConfig.name}</span>
          <span className="text-sm text-muted">
            {footerContent.copyright}
          </span>
        </div>
        <div className="flex gap-6">
          {footerContent.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
