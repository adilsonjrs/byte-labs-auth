"use client";

import { motion } from "motion/react";
import { JSX } from "react";

export function FingerPrint(): JSX.Element {
  const pathVariants = {
    animate: (i: number) => ({
      pathLength: [0, 1, 1, 0], // Desenha, mantém, e apaga
      opacity: [0, 1, 1, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        repeatDelay: 1,
        ease: "easeInOut" as const,
        delay: i * 0.15, // Efeito cascata entre as linhas
      },
    }),
  };

  return (
    <div className="relative h-full flex items-center justify-center p-12 bg-[#050505] rounded-r-3xl border border-[#02c9b2]/10 overflow-hidden">
      {/* Glow de fundo pulsante sincronizado */}
      <motion.div
        animate={{
          opacity: [0.1, 0.3, 0.1],
          scale: [0.8, 1.1, 0.8]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0 bg-[#02c9b2] blur-[60px] pointer-events-none"
      />

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100"
        height="100"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative z-10 filter drop-shadow-[0_0_8px_rgba(2,201,178,0.5)]"
      >
        {/* Mapeamento dos paths originais para motion.paths */}
        <motion.path
          d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"
          stroke="#02c9b2"
          variants={pathVariants}
          animate="animate"
          custom={0}
        />
        <motion.path
          d="M14 13.12c0 2.38 0 6.38-1 8.88"
          stroke="#02c9b2"
          variants={pathVariants}
          animate="animate"
          custom={1}
        />
        <motion.path
          d="M17.29 21.02c.12-.6.43-2.3.5-3.02"
          stroke="#008a7a"
          variants={pathVariants}
          animate="animate"
          custom={2}
        />
        <motion.path
          d="M2 12a10 10 0 0 1 18-6"
          stroke="#02c9b2"
          variants={pathVariants}
          animate="animate"
          custom={3}
        />
        <motion.path
          d="M2 16h.01"
          stroke="#02c9b2"
          variants={pathVariants}
          animate="animate"
          custom={4}
        />
        <motion.path
          d="M21.8 16c.2-2 .131-5.354 0-6"
          stroke="#5efce8"
          variants={pathVariants}
          animate="animate"
          custom={5}
        />
        <motion.path
          d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"
          stroke="#02c9b2"
          variants={pathVariants}
          animate="animate"
          custom={6}
        />
        <motion.path
          d="M8.65 22c.21-.66.45-1.32.57-2"
          stroke="#02c9b2"
          variants={pathVariants}
          animate="animate"
          custom={7}
        />
        <motion.path
          d="M9 6.8a6 6 0 0 1 9 5.2v2"
          stroke="#02c9b2"
          variants={pathVariants}
          animate="animate"
          custom={8}
        />
      </svg>
    </div>
  );
};