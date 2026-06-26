"use client";

import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { MoroccanPattern } from "@/components/MoroccanPattern";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export function About() {
  const { t, locale, dir } = useLanguage();

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <MoroccanPattern opacity={0.03} />
      <div className="mx-auto max-w-7xl px-4 md:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div dir={dir}>
            <SectionHeading label={t.about.label} title={t.about.title} />
            <FadeIn delay={0.1}>
              <p
                className={`text-lg text-parchment/80 leading-relaxed mb-6 ${
                  locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                }`}
              >
                {t.about.p1}
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p
                className={`text-lg text-parchment/65 leading-relaxed ${
                  locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                }`}
              >
                {t.about.p2}
              </p>
            </FadeIn>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {t.about.stats.map((stat, i) => (
                <FadeIn key={stat.label} delay={0.1 * i}>
                  <div className="glass-moroccan rounded-2xl p-4 text-center border-moroccan">
                    <div className="text-2xl md:text-3xl font-bold text-gold">
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-parchment/50 mt-1">
                      {stat.label}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn direction={dir === "rtl" ? "left" : "right"}>
            <div className="relative">
              <div className="absolute -inset-2 rounded-t-[3rem] rounded-b-2xl border border-gold/15 pointer-events-none" />
              <div className="relative aspect-[4/5] rounded-t-[2.5rem] rounded-b-2xl overflow-hidden border-moroccan group">
                <Image
                  src="/images/piece5.jpg"
                  alt={t.about.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-transparent to-transparent" />
                <div className="absolute top-4 inset-x-4 flex gap-1 justify-center">
                  <span className="h-1 flex-1 max-w-12 bg-morocco-red rounded-full" />
                  <span className="h-1 flex-1 max-w-12 bg-gold rounded-full" />
                  <span className="h-1 flex-1 max-w-12 bg-morocco-green rounded-full" />
                </div>
                <div className="absolute bottom-6 inset-x-6 glass-moroccan rounded-xl p-4">
                  <p
                    className={`text-sm text-gold font-semibold ${
                      locale === "ar" ? "font-[family-name:var(--font-noto)]" : ""
                    }`}
                  >
                    {locale === "ar"
                      ? "المندوبية السامية لقدماء المقاومين وأعضاء جيش التحرير"
                      : "Délégation Supérieure des Anciens Résistants"}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
