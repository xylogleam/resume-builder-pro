import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const currentYear = new Date().getFullYear();

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Templates", to: "/templates" },
  { label: "Create Resume", to: "/create" },
  { label: "Saved Work", to: "/saved" },
];

export default function Footer() {
  return (
    <footer
      className="bg-card border-t border-border mt-auto"
      data-ocid="footer"
    >
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div>
              <span className="font-display font-bold text-xl text-foreground">
                AS Co Limited
              </span>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed max-w-xs">
                Empowering job seekers with professional resume tools to craft
                their career story.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/923167546414"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                data-ocid="social-whatsapp"
              >
                <SiWhatsapp className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:xylogleam@gmail.com"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth"
                  data-ocid="footer-email"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  xylogleam@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923167546414"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth"
                  aria-label="WhatsApp Chat"
                  data-ocid="footer-whatsapp"
                >
                  <SiWhatsapp className="w-4 h-4 shrink-0" />
                  WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex items-center justify-center text-xs text-muted-foreground">
          <p>© {currentYear} AS Co Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
