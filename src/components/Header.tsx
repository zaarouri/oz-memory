"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { navItems } from "@/lib/i18n";

export function Header() {
  const { locale, t, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 80], [0.6, 1]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLabels = t.nav;

  return (
    <motion.header
      style={{ opacity: headerOpacity }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-moroccan shadow-lg shadow-gold/5 border-b border-gold/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-gold/40 group-hover:border-gold transition-colors">
            <Image
              src="/images/logo-title.png"
              alt="Logo"
              fill
              className="object-cover scale-150"
            />
          </div>
          <span className="hidden sm:block text-sm font-semibold text-parchment/90 max-w-[180px] leading-tight">
            {locale === "ar" ? "فضاء الذاكرة" : "Mémoire · Oued Zem"}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="px-3 py-2 text-sm text-parchment/70 hover:text-gold transition-colors rounded-lg hover:bg-gold/5"
            >
              {navLabels[item.id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="glass-moroccan px-3 py-1.5 rounded-full text-xs font-bold tracking-wide text-gold hover:bg-gold/10 transition-colors border border-gold/20"
            aria-label="Toggle language"
          >
            {locale === "ar" ? "FR" : "عربي"}
          </button>

          <button
            type="button"
            className="lg:hidden p-2 rounded-lg hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden glass-moroccan border-t border-gold/10 px-4 py-4"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-parchment/80 hover:text-gold border-b border-gold/10 last:border-0"
            >
              {navLabels[item.id]}
            </a>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}
