import Link from "next/link";
import { Zap, Github, Twitter, Instagram, Youtube } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "/changelog" },
    { label: "Roadmap", href: "/roadmap" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "GDPR", href: "/gdpr" },
  ],
  Community: [
    { label: "Discord", href: "https://discord.gg/fitforge" },
    { label: "Reddit", href: "https://reddit.com/r/fitforge" },
    { label: "Forum", href: "/community" },
    { label: "Support", href: "/support" },
  ],
};

const socials = [
  { icon: Github, href: "https://github.com/fitforge", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com/fitforge", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com/fitforge", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@fitforge", label: "YouTube" },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-border/50 bg-background/60">
      <div className="section-container py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand shadow-brand">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient-brand">FitForge</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-xs">
              The premium fitness platform for athletes, trainers, and gym owners. Built to help you reach your peak.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 hover:border-border hover:bg-accent/10 transition-colors"
                >
                  <social.icon className="h-4 w-4 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} FitForge Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground/60">
              Built with ❤️ for athletes everywhere
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
