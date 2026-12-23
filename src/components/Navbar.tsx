"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { navItems } from "@/lib/data";
import { Link, usePathname } from "@/i18n/routing";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { HiMenuAlt3, HiX } from "react-icons/hi";

/**
 * Navbar component with responsive hamburger menu, theme toggle,
 * language switcher, scroll spy, and permanent glassmorphism.
 */
export default function Navbar() {
  const t = useTranslations();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy – track which section is in view
  useEffect(() => {
    if (!isHome) return;

    const sectionIds = navItems.map((item) => item.href.replace("#", ""));

    const handleScrollSpy = () => {
      const viewportMiddle = window.scrollY + window.innerHeight * 0.4;
      let current = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= viewportMiddle) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [isHome]);

  const handleNavClick = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled
          ? "bg-background/80 backdrop-blur-sm md:backdrop-blur-xl shadow-lg border-b border-card-border/60"
          : "bg-transparent"}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? "h-14" : "h-16"}`}>
          {/* Logo */}
          <Link href="/" className="relative flex items-center group">
            <AnimatePresence mode="wait">
              {isScrolled ? (
                <motion.div
                  key="avatar"
                  initial={{ scale: 0, rotate: -180, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  exit={{ scale: 0, rotate: 180, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="relative"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Image
                    src="/me.jpg"
                    alt="JA"
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover border-2 border-primary/40 shadow-md shadow-primary/20"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-background" />
                </motion.div>
              ) : (
                <motion.span
                  key="text"
                  className="inline-block gradient-text font-bold text-xl"
                  initial={{ scale: 0, rotate: 180, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  exit={{ scale: 0, rotate: -180, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  whileHover={{
                    scale: [1, 1.2, 0.95, 1.1],
                    rotate: [0, -6, 6, 0],
                    transition: { duration: 0.5 },
                  }}
                  whileTap={{ scale: 0.85 }}
                >
                  JA
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <Link
                  key={item.href}
                  href={isHome ? item.href : `/${item.href}`}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200
                    ${isHome && isActive ? "text-primary" : "text-muted hover:text-foreground"}`}
                >
                  {isHome && isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary/10 border border-primary/30"
                      transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{t(item.labelKey)}</span>
                </Link>
              );
            })}
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-card-border">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageSwitcher />
            <ThemeToggle />
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-primary/10 border border-primary/30 text-primary transition-colors"
              aria-label="Toggle menu"
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileMenuOpen ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  {mobileMenuOpen ? (
                    <HiX size={22} />
                  ) : (
                    <HiMenuAlt3 size={22} />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-background/95 backdrop-blur-lg border-b border-card-border overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item, index) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.25 }}
                  >
                    <Link
                      href={isHome ? item.href : `/${item.href}`}
                      onClick={handleNavClick}
                      className={`block py-3 px-4 rounded-lg text-base font-medium transition-all duration-200
                      ${
                        isHome && isActive
                          ? "text-primary bg-primary/10 border-l-2 border-primary"
                          : "text-muted hover:text-foreground hover:bg-card"
                      }`}
                    >
                      {t(item.labelKey)}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
