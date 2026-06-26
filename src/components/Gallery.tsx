"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { galleryImages } from "@/lib/i18n";

export function Gallery() {
  const { t, dir } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const displayImages = galleryImages.filter((img) => !img.src.includes("logo-title"));

  return (
    <section id="gallery" className="py-24 md:py-32 bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 md:px-8" dir={dir}>
        <SectionHeading
          label={t.gallery.label}
          title={t.gallery.title}
          align="center"
        />

        <div className="mt-10 rounded-[2rem] border border-gold/20 bg-gradient-to-br from-ink/70 via-ink/60 to-morocco-red/10 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.25)] md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-gold/70">
                {dir === "rtl" ? "الذاكرة المرئية" : "Mémoire visuelle"}
              </p>
              <h3 className={`mt-2 text-2xl font-bold text-gold-light ${dir === "rtl" ? "font-[family-name:var(--font-noto)]" : ""}`}>
                {dir === "rtl" ? "أرشيف المدينة وذكرياتها" : "Archives de la ville et de ses mémoires"}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-parchment/70">
              {dir === "rtl"
                ? "مجموعة من المقاطع التاريخية والوثائقية التي تعيد إحياء الذاكرة الجماعية لمدينة وادي زم."
                : "Une collection de vidéos historiques et documentaires qui réactivent la mémoire collective de la ville d'Oued Zem."}
            </p>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            {[
              {
                src: "https://www.youtube.com/embed/OE1rwbshZGs?si=KNJGNa1PauFHOFgT",
                title: dir === "rtl" ? "مقطع تاريخي 1" : "Vidéo historique 1",
              },
              {
                src: "https://www.youtube.com/embed/3Or22sdwWzc?si=zLiI-Q_1WSYQ04Yu",
                title: dir === "rtl" ? "مقطع تاريخي 2" : "Vidéo historique 2",
              },
              {
                src: "https://www.youtube.com/embed/TZEbCmYdSm8?si=MObOHdmBympM9cYw",
                title: dir === "rtl" ? "مقطع تاريخي 3" : "Vidéo historique 3",
              },
            ].map((video) => (
              <div key={video.src} className="overflow-hidden rounded-2xl border border-gold/20 bg-ink/70">
                <iframe
                  src={video.src}
                  title={video.title}
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 mt-12">
          {displayImages.map((image, index) => (
            <FadeIn key={image.src} delay={(index % 6) * 0.08}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelected(index)}
                className="relative w-full break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer border border-white/5"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors flex items-center justify-center">
                  <ZoomIn
                    className="opacity-0 group-hover:opacity-100 text-cyan-glow transition-opacity"
                    size={32}
                  />
                </div>
              </motion.button>
            </FadeIn>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-6 end-6 p-2 rounded-full glass text-white hover:text-cyan-glow"
              aria-label="Close"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={displayImages[selected].src}
                alt={displayImages[selected].alt}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[85vh] object-contain rounded-2xl border-glow"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
