import { Button } from "@/components/ui/button";
import { Link, useRouter } from "@tanstack/react-router";
import { FileText, Menu, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { DownloadButton } from "./DownloadPanel";
import MobileMenu from "./MobileMenu";

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Templates", to: "/templates" },
  { label: "Create Resume", to: "/create" },
  { label: "Saved Work", to: "/saved" },
  { label: "About Us", to: "/about", subtle: true },
];

export default function Header({ isDark, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  return (
    <>
      <header
        className="sticky top-0 z-50 bg-card border-b border-border shadow-card"
        data-ocid="nav"
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-green">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-lg text-foreground leading-tight">
              Resume<span className="text-accent">Builder</span>
              <span className="text-xs font-body font-normal text-muted-foreground ml-1 hidden sm:inline">
                Pro
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={[
                  "px-3 py-2 rounded-md text-sm font-medium transition-smooth",
                  currentPath === link.to
                    ? "bg-primary/10 text-primary font-semibold"
                    : link.subtle
                      ? "text-muted-foreground/70 hover:text-muted-foreground hover:bg-muted/50 text-xs"
                      : "text-muted-foreground hover:text-primary hover:bg-primary/8",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
            {/* Download CV — always visible in navbar after Templates */}
            <div className="ml-1">
              <DownloadButton size="default" />
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              data-ocid="theme-toggle"
              className="shrink-0 hover:text-primary hover:bg-primary/10"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>

            <Link to="/create" className="hidden md:block">
              <Button
                size="sm"
                data-ocid="nav-create-cta"
                className="transition-smooth bg-primary hover:bg-primary/90 text-primary-foreground shadow-green font-semibold"
              >
                + New Resume
              </Button>
            </Link>

            {/* Mobile hamburger */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden shrink-0 hover:text-primary hover:bg-primary/10"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              data-ocid="hamburger-btn"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
        currentPath={currentPath}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />
    </>
  );
}
