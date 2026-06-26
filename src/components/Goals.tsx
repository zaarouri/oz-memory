"use client";

import { motion } from "framer-motion";
import { Award, Radio, Users } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const icons = {
  radiate: Radio,
  citizenship: Users,
  honor: Award,
};

export function Goals() {
  const { t, locale, dir } = useLanguage();

  return (
    <section id="goals" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 md:px-8" dir={dir}>
        <SectionHeading label={t.goals.label} title={t.goals.title} />

        <div className="space-y-6">
          {t.goals.items.map((item, index) => {
            const Icon = icons[item.icon as keyof typeof icons];
            const isEven = index % 2 === 0;

            return (
              <FadeIn key={item.title} delay={index * 0.1}>
                <motion.div
                  whileInView={{ x: 0, opacity: 1 }}
                  initial={{ x: isEven ? (dir === "rtl" ? 40 : -40) : dir === "rtl" ? -40 : 40, opacity: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`flex flex-col md:flex-row gap-6 items-start md:items-center glass rounded-3xl p-6 md:p-8 border-glow ${
                    !isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex-shrink-0 p-5 rounded-2xl bg-gradient-to-br from-cyan-glow/20 to-cyan-deep/10 text-cyan-glow">
                    <Icon size={32} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-xl md:text-2xl font-bold mb-3 ${
                        locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-white/65 leading-relaxed text-lg ${
                        locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                  <div className="hidden md:block text-6xl font-black text-white/5 select-none">
                    0{index + 1}
                  </div>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
