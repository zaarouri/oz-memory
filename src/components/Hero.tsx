"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { MoroccanPattern, MoroccanStar } from "@/components/MoroccanPattern";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { t, locale, dir } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/space.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/70 via-ink/85 to-ink-deep" />
      </div>

      <MoroccanPattern opacity={0.04} />

      <motion.div
        className="absolute top-1/4 end-8 w-32 h-32 text-gold/20 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <MoroccanStar className="w-full h-full" />
      </motion.div>

      <div
        className="absolute top-1/3 start-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-morocco-red/10 blur-[100px] animate-pulse-gold"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center" dir={dir}>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex justify-center"
        >
          <div className="relative w-full max-w-3xl animate-float rounded-[2rem] border border-gold/20 bg-ink/35 px-6 py-8 shadow-[0_0_60px_rgba(196,160,82,0.25)] backdrop-blur-md sm:px-8 md:px-10 md:py-10">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-morocco-red/20 via-gold/10 to-morocco-green/20 blur-xl" />
            <h1
              className={`relative text-center font-bold leading-tight tracking-[0.02em] text-gold-light ${
                locale === "ar"
                  ? "font-[family-name:var(--font-noto)] text-3xl sm:text-4xl md:text-5xl"
                  : "text-2xl sm:text-3xl md:text-4xl"
              }`}
            >
              {locale === "ar"
                ? "فضاء الذاكرة التاريخية للمقاومة والتحرير بوادي زم"
                : "Espace de la Mémoire Historique de la Résistance et de la Libération à Oued Zem"}
            </h1>
            <p className="relative mt-4 text-center text-sm uppercase tracking-[0.35em] text-gold/70 sm:text-base">
              {locale === "ar" ? "مدينة الشهداء · المغرب" : "Ville des Martyrs · Maroc"}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-gold">
            <path
              d="M12 2 L14 9 L21 9 L15.5 13.5 L17.5 21 L12 16.5 L6.5 21 L8.5 13.5 L3 9 L10 9 Z"
              fill="currentColor"
            />
          </svg>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-lg md:text-xl text-gold-light/90 font-medium tracking-wide mb-10"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#facilities"
            className="group relative px-8 py-3.5 rounded-full gradient-morocco text-parchment font-bold text-sm overflow-hidden transition-transform hover:scale-105 shadow-lg shadow-morocco-red/20"
          >
            <span className="relative z-10">{t.hero.cta}</span>
            <span className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-full border border-gold/40 text-gold font-semibold text-sm hover:bg-gold/10 transition-colors"
          >
            {t.hero.ctaSecondary}
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/60 hover:text-gold transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown className="animate-bounce" size={28} />
      </motion.a>
    </section>
  );
}
