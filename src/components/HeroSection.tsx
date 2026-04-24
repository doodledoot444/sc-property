"use client";

import { motion, Variants } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

export function HeroSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0, scale: 0.985 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.45, ease: EASE_OUT, staggerChildren: 0.08 },
        },
      }}
      className="relative overflow-hidden rounded-3xl bg-[var(--color-paper)] px-8 py-16"
    >
      <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--color-line),transparent)]" />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(31,90,120,0.18),_transparent_60%)]" />
      <div className="absolute -bottom-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(160,121,75,0.2),_transparent_60%)]" />

      <motion.p
        variants={fadeInUp}
        className="relative text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-brand)]"
      >
        Premium curated properties
      </motion.p>
      <motion.h1
        variants={fadeInUp}
        className="relative mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-[var(--color-ink)] md:text-5xl"
      >
        Professional staycation spaces crafted for your next break.
      </motion.h1>
      <motion.p
        variants={fadeInUp}
        className="relative mt-8 max-w-2xl text-base leading-relaxed text-zinc-600"
      >
        Explore handpicked homes, villas, lofts, and penthouses. Hover each photo for a preview,
        then click to reveal rates, stay details, star ratings, and popular amenities.
      </motion.p>
    </motion.section>
  );
}
