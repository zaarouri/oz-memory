"use client";

import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const contactItems = [
  { icon: MapPin, key: "location" as const },
  { icon: Clock, key: "hours" as const },
  { icon: Phone, key: "phone" as const },
  { icon: Mail, key: "email" as const },
];

export function Contact() {
  const { t, locale, dir } = useLanguage();

  return (
    <section id="contact" className="py-24 md:py-32 bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 md:px-8" dir={dir}>
        <SectionHeading
          label={t.contact.label}
          title={t.contact.title}
          description={t.contact.description}
          align="center"
        />

        <FadeIn>
          <div className="max-w-3xl mx-auto glass rounded-3xl p-8 md:p-12 border-glow">
            <div className="space-y-6">
              {contactItems.map(({ icon: Icon, key }, index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: dir === "rtl" ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 p-3 rounded-xl bg-cyan-glow/10 text-cyan-glow">
                    <Icon size={20} />
                  </div>
                  <p className="text-white/75 text-lg pt-2">{t.contact[key]}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 text-center">
              <p className="text-white/50 text-sm mb-4">
                {locale === "ar"
                  ? "هل ترغب في معرفة المزيد عن أحداث 1955؟"
                  : "En savoir plus sur les événements de 1955 ?"}
              </p>
              <a
                href={`mailto:${t.contact.email}`}
                className="inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-cyan-glow to-cyan-deep text-ink font-bold text-sm hover:scale-105 transition-transform"
              >
                {locale === "ar" ? "أرسل استفسارك" : "Envoyer une demande"}
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
