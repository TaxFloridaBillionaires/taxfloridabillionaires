import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { trackEvent } from "@/lib/publicSubmit";
import { useLanguage } from "@/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

// "title" is the English name kept for tracking; the menu shows the translated label.
const navItems = [
  { key: "home", title: "Home", url: "/", exact: true },
  { key: "richest", title: "Richest People in Florida", url: "/richest-person-in-florida" },
] as const;

interface NavPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const PanelContent = ({ onClose }: { onClose: () => void }) => {
  const { t } = useLanguage();

  const handleClick = (title: string, url: string) => {
    trackEvent("nav_panel_click", { title, url });
    onClose();
  };

  return (
    <div className="flex flex-col h-full px-6 py-8 sm:py-10">
      <div className="flex items-center justify-between mb-10">
        <span className="font-display text-2xl sm:text-3xl text-primary-foreground tracking-wide">
          {t.nav.menu}
        </span>
        <button
          onClick={onClose}
          className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          aria-label={t.nav.close}
        >
          <X className="w-7 h-7" />
        </button>
      </div>

      <nav className="flex-1">
        <ul className="space-y-2">
          {navItems.map((item) => {
            return (
              <li key={item.url}>
                <NavLink
                  to={item.url}
                  onClick={() => handleClick(item.title, item.url)}
                  className={({ isActive }) =>
                    `block font-display text-2xl sm:text-3xl tracking-wide py-3 px-2 rounded-sm transition-colors ${
                      isActive
                        ? "text-primary-foreground bg-primary-foreground/15"
                        : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                    }`
                  }
                  end={"exact" in item}
                >
                  {t.nav[item.key]}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div>
        <p className="font-display text-lg text-primary-foreground/80 mb-2">{t.nav.language}</p>
        <LanguageSwitcher tone="onRed" />
      </div>
    </div>
  );
};

export const NavPanel = ({ isOpen, onClose }: NavPanelProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/70 z-50"
          />

          {/* Desktop: right-side drawer */}
          <motion.aside
            key="desktop-nav"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block fixed top-0 right-0 h-full w-1/3 min-w-[320px] max-w-[420px] bg-primary z-50 shadow-2xl"
          >
            <PanelContent onClose={onClose} />
          </motion.aside>

          {/* Mobile: bottom sheet */}
          <motion.aside
            key="mobile-nav"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed bottom-0 left-0 right-0 h-[80vh] bg-primary z-50 shadow-2xl rounded-t-2xl"
          >
            <PanelContent onClose={onClose} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

interface NavTriggerProps {
  onOpen: () => void;
}

export const NavTrigger = ({ onOpen }: NavTriggerProps) => {
  const { t } = useLanguage();
  const handleClick = () => {
    trackEvent("nav_panel_open");
    onOpen();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={t.nav.open}
      className="fixed bottom-4 right-4 z-40 bg-primary text-primary-foreground w-12 h-12 rounded-sm flex items-center justify-center shadow-lg hover:brightness-110 transition-all"
    >
      <Menu className="w-6 h-6" />
    </button>
  );
};
