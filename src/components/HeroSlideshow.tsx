"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const slides = [
    {
      image: PlaceHolderImages.find(img => img.id === "hero-1")?.imageUrl || "",
      title: "L'Excellence de la Scène",
      subtitle: "Maître de Cérémonie International",
    },
    {
      image: "https://picsum.photos/seed/kevin-stage/1920/1080",
      title: "Prestige & Émotion",
      subtitle: "Kevin First • Signature de Prestige",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current].image}
            alt="Hero Background"
            fill
            className="object-cover opacity-60"
            priority
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-primary font-headline tracking-[0.3em] uppercase mb-4 text-sm md:text-base"
        >
          {slides[current].subtitle}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-5xl md:text-8xl font-headline font-bold text-white mb-8 tracking-tighter"
        >
          KEVIN <span className="gold-text-gradient">FIRST</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <a href="/booking" className="bg-gold-gradient text-background px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(198,167,94,0.3)]">
            Réserver maintenant
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-12 h-[2px] transition-all duration-300 ${current === i ? "bg-primary" : "bg-white/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
