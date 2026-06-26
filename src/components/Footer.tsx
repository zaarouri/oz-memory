"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { socialLinks } from "@/lib/i18n";

export function Footer() {
  const { t, dir } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-ink pt-16 pb-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-glow/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 md:px-8" dir={dir}>
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="relative h-16 w-full max-w-md mb-6">
              <Image
                src="/images/logo-title.png"
                alt={t.footer.org}
                fill
                className="object-contain object-start"
              />
            </div>
            <p className="text-white/50 max-w-lg leading-relaxed">{t.footer.org}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-glow mb-4">
              {t.footer.follow}
            </h4>
            <div className="flex gap-3">
              <motion.a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-12 h-12 rounded-full glass border-glow text-cyan-glow hover:bg-cyan-glow/10 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={22} />
              </motion.a>
              <motion.a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-12 h-12 rounded-full glass border-glow text-cyan-glow hover:bg-cyan-glow/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={22} />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>
            © {year} — {t.footer.rights}
          </p>
          <p>{t.footer.org}</p>
        </div>
      </div>
    </footer>
  );
}
