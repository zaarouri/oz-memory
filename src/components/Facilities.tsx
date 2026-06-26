"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Clapperboard, MonitorPlay, Users } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { MoroccanDivider, MoroccanPattern } from "@/components/MoroccanPattern";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const icons = {
  media: MonitorPlay,
  library: BookOpen,
  cinema: Clapperboard,
  conference: Users,
};

export function Facilities() {
  const { t, locale, dir } = useLanguage();
  const [activeFloor, setActiveFloor] = useState(0);
  const floors = t.facilities.floors;

  return (
    <section id="facilities" className="py-24 md:py-32 relative overflow-hidden">
      <MoroccanPattern opacity={0.05} />
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-morocco-red via-gold to-morocco-green opacity-60" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative" dir={dir}>
        <SectionHeading
          label={t.facilities.label}
          title={t.facilities.title}
          description={t.facilities.description}
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mx-auto mb-10 max-w-4xl rounded-[2rem] border border-gold/20 bg-gradient-to-br from-ink/70 via-ink/60 to-morocco-red/10 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.25)] md:p-8"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-gold/70">
                {locale === "ar" ? "ممر الذاكرة" : "Passage de la mémoire"}
              </p>
              <p
                className={`mt-2 text-lg leading-relaxed text-parchment/80 ${
                  locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                }`}
              >
                {t.facilities.description}
              </p>
            </div>
            <div className="rounded-2xl border border-gold/20 bg-gold/10 px-4 py-3 text-sm text-gold/80">
              {locale === "ar" ? "طابقان · أربع فضاءات · تاريخ حي" : "Deux étages · Quatre espaces · Histoire vivante"}
            </div>
          </div>
        </motion.div>

        {/* Floor selector tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          {floors.map((floor, index) => (
            <motion.button
              key={floor.id}
              type="button"
              onClick={() => setActiveFloor(index)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative px-6 py-4 rounded-2xl transition-all duration-500 min-w-[200px] ${
                activeFloor === index
                  ? "glass-moroccan border-moroccan shadow-lg shadow-gold/10"
                  : "border border-gold/10 bg-surface/40 hover:border-gold/30"
              }`}
            >
              {activeFloor === index && (
                <motion.div
                  layoutId="floor-indicator"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-morocco-red/10 via-gold/5 to-morocco-green/10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className="relative">
                <span className="text-xs uppercase tracking-widest text-gold/70">
                  {locale === "ar" ? `الطابق ${floor.level}` : `Étage ${floor.level}`}
                </span>
                <p
                  className={`text-lg font-bold mt-1 ${
                    locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                  }`}
                >
                  {floor.title}
                </p>
                <p className="text-sm text-parchment/50 mt-0.5">{floor.subtitle}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFloor}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              {/* Floor image with Moroccan arch */}
              <FadeIn direction={dir === "rtl" ? "right" : "left"}>
                <div className="relative">
                  <div className="absolute -inset-3 rounded-t-[4rem] rounded-b-3xl border border-gold/20 bg-gradient-to-b from-gold/10 to-transparent pointer-events-none" />
                  <div className="relative aspect-[4/5] rounded-t-[3.5rem] rounded-b-2xl overflow-hidden border-moroccan">
                    <motion.div
                      initial={{ opacity: 0.6 }}
                      animate={{ opacity: [0.6, 0.85, 0.6], scale: [1, 1.02, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-0 z-10 rounded-t-[3.5rem] rounded-b-2xl bg-gradient-to-tr from-morocco-red/20 via-transparent to-gold/10"
                    />
                    <Image
                      src={floors[activeFloor].image}
                      alt={floors[activeFloor].title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink/20 to-transparent" />
                    <div className="absolute top-6 inset-x-6 flex justify-between items-start">
                      <span className="glass-moroccan px-4 py-2 rounded-full text-gold font-bold text-2xl">
                        {floors[activeFloor].level}
                      </span>
                      <div className="flex gap-1">
                        <span className="w-3 h-3 rounded-full bg-morocco-red" />
                        <span className="w-3 h-3 rounded-full bg-gold" />
                        <span className="w-3 h-3 rounded-full bg-morocco-green" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 inset-x-6">
                      <h3
                        className={`text-2xl font-bold text-gold-light ${
                          locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                        }`}
                      >
                        {floors[activeFloor].title}
                      </h3>
                      <p className="text-parchment/60 mt-1">{floors[activeFloor].subtitle}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Spaces cards */}
              <div className="space-y-6">
                {floors[activeFloor].spaces.map((space, index) => {
                  const Icon = icons[space.icon as keyof typeof icons];
                  return (
                    <motion.article
                      key={space.title}
                      initial={{ opacity: 0, x: dir === "rtl" ? -40 : 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + index * 0.15, duration: 0.6 }}
                      whileHover={{ y: -6, scale: 1.01, x: dir === "rtl" ? -2 : 2 }}
                      className="group glass-moroccan rounded-2xl p-6 md:p-8 border-moroccan hover:border-gold/40 transition-colors"
                    >
                      <div className="flex items-start gap-5">
                        <div className="flex-shrink-0 p-4 rounded-xl bg-gradient-to-br from-morocco-red/20 to-morocco-green/10 text-gold group-hover:from-morocco-red/30 group-hover:to-morocco-green/20 transition-colors">
                          <Icon size={28} strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4
                            className={`text-xl font-bold mb-3 text-gold-light group-hover:text-gold transition-colors ${
                              locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                            }`}
                          >
                            {space.title}
                          </h4>
                          <p
                            className={`text-parchment/70 leading-relaxed ${
                              locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                            }`}
                          >
                            {space.description}
                          </p>
                          {space.title === "قاعة عرض الأفلام الوثائقية" && (
                            <div className="mt-5 overflow-hidden rounded-2xl border border-gold/20 bg-ink/70 p-2 shadow-inner shadow-black/30">
                              <iframe
                                src="https://fresques.ina.fr/independances/export/player/Indepe00166/512x384"
                                title="Documentaire sur l'indépendance"
                                className="w-full rounded-xl border-0"
                                style={{ aspectRatio: "512 / 434" }}
                                allowFullScreen
                              />
                            </div>
                          )}
                          <div className="flex flex-wrap gap-2 mt-4">
                            {space.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-3 py-1 rounded-full border border-gold/20 text-gold/80 bg-gold/5"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <MoroccanDivider className="mt-20 max-w-md mx-auto" />

        {/* Vertical building timeline — both floors overview */}
        <div className="mt-16 relative">
          <div className="absolute top-0 bottom-0 start-1/2 w-px bg-gradient-to-b from-morocco-red via-gold to-morocco-green hidden md:block" />
          {[...floors].reverse().map((floor, index) => (
            <FadeIn key={floor.id} delay={index * 0.2}>
              <div
                className={`relative flex flex-col md:flex-row items-center gap-6 mb-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:flex absolute start-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold border-2 border-ink-deep z-10" />
                <div className="md:w-1/2 flex justify-center">
                  <div className="relative w-48 h-32 rounded-xl overflow-hidden border border-gold/20">
                    <Image src={floor.image} alt={floor.title} fill className="object-cover" />
                  </div>
                </div>
                <div className={`md:w-1/2 text-center ${index % 2 === 0 ? "md:text-start" : "md:text-end"}`}>
                  <span className="text-gold text-sm font-semibold">
                    {locale === "ar" ? `الطابق ${floor.level}` : `Étage ${floor.level}`}
                  </span>
                  <p className="font-bold text-lg mt-1">{floor.title}</p>
                  <p className="text-parchment/50 text-sm">
                    {floor.spaces.map((s) => s.title).join(" · ")}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
