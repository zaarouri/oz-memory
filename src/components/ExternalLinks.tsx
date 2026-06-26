"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export function ExternalLinks() {
  const { t, locale, dir } = useLanguage();

  return (
    <section id="links" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-8" dir={dir}>
        <SectionHeading
          label={t.links.label}
          title={t.links.title}
          description={t.links.description}
          align="center"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {t.links.items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.12}>
              <motion.a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6 }}
                className="block h-full glass rounded-3xl p-8 border-glow group hover:border-cyan-glow/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold group-hover:text-cyan-glow transition-colors">
                    {item.title}
                  </h3>
                  <ExternalLink
                    size={18}
                    className="text-white/30 group-hover:text-cyan-glow transition-colors flex-shrink-0 mt-1"
                  />
                </div>
                <p className="text-white/60 leading-relaxed">{item.description}</p>
                <span className="inline-block mt-6 text-sm text-cyan-glow/80 group-hover:text-cyan-glow">
                  {locale === "ar" ? "زيارة الرابط ←" : "Visiter le lien →"}
                </span>
              </motion.a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
