"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  align?: "start" | "center";
};

export function SectionHeading({
  label,
  title,
  description,
  align = "start",
}: SectionHeadingProps) {
  const { locale, dir } = useLanguage();
  const isCenter = align === "center";

  return (
    <div
      className={`mb-12 md:mb-16 ${isCenter ? "text-center mx-auto max-w-3xl" : ""}`}
      dir={dir}
    >
      <motion.span
        initial={{ opacity: 0, x: dir === "rtl" ? 20 : -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-gold mb-3"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${
          locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
        }`}
      >
        <span className="gradient-text">{title}</span>
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-4 text-lg text-parchment/65 leading-relaxed ${
            isCenter ? "mx-auto" : "max-w-2xl"
          }`}
        >
          {description}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`mt-6 h-px w-24 bg-gradient-to-r from-gold via-morocco-red/50 to-transparent ${isCenter ? "mx-auto" : ""}`}
      />
    </div>
  );
}
