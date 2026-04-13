import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { DownloadButton } from "./DownloadPanel";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  navLinks: { label: string; to: string; subtle?: boolean }[];
  currentPath: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function MobileMenu({
  open,
  onClose,
  navLinks,
  currentPath,
  isDark,
  onToggleTheme,
}: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            className="fixed top-0 right-0 z-50 h-full w-72 bg-card border-l border-border shadow-elevated flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-border">
              <span className="font-display font-semibold text-foreground">
                Menu
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Close menu"
                data-ocid="mobile-menu-close"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.to}
                    onClick={onClose}
                    className={[
                      "flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-smooth",
                      currentPath === link.to
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted",
                    ].join(" ")}
                    data-ocid={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              {/* Download CV button — after all nav links */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="mt-1"
              >
                <DownloadButton
                  className="w-full justify-center"
                  size="default"
                />
              </motion.div>
            </nav>

            {/* Footer actions */}
            <div className="px-4 pb-6 pt-2 border-t border-border flex flex-col gap-3">
              <Button
                variant="ghost"
                className="w-full justify-start gap-2"
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
              >
                {isDark ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                {isDark ? "Light Mode" : "Dark Mode"}
              </Button>
              <Link to="/create" onClick={onClose}>
                <Button className="w-full" data-ocid="mobile-create-cta">
                  + Create New Resume
                </Button>
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
