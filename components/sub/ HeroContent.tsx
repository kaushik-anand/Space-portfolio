"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/components/sub/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

const relevantIcons = [
  { name: "JavaScript", src: "/js.png", invert: false },
  { name: "React", src: "/react.png", invert: false },
  { name: "Next.js", src: "/next.png", invert: false },
  { name: "HTML", src: "/html.png", invert: false },
  { name: "CSS", src: "/css.png", invert: false },
  { name: "Python", src: "/python.png", invert: false },
  { name: "Git", src: "/github2.png", invert: true },
];

const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="relative flex flex-col-reverse md:flex-row items-center justify-center gap-8 md:gap-12 px-6 sm:px-10 md:px-20 pt-28 md:pt-36 pb-12 w-full max-w-7xl mx-auto z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-4 md:gap-5 justify-center text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-3 border border-[#7042f88b] opacity-[0.95] bg-[#030014]/60"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-4 w-4 md:h-5 md:w-5" />
          <span className="Welcome-text text-[13px]">Building Havvok</span>
        </motion.div>

        <motion.h1
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 mt-2 text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-[640px] leading-tight"
        >
          <span>
            <span className="text-violet-300">Namaste,</span> I&apos;m Kaushik{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Anand
            </span>{" "}
            from Pune
          </span>
        </motion.h1>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base md:text-lg text-gray-200 my-2 max-w-[600px] leading-relaxed"
        >
          I&apos;m building Havvok, a D2C streetwear brand that has shipped
          thousands of orders across India and crossed 8-figure (₹) revenue in
          its first year. I lead a team of 10 across product, marketing,
          technology and operations.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-wrap items-center gap-4 mt-2"
        >
          <a
            href="https://havvok.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 button-primary text-center text-white font-medium cursor-pointer rounded-lg border border-[#7042f88b] transition-colors"
          >
            See Havvok
          </a>
          <a
            href="#contact"
            className="px-6 py-2.5 bg-[#0f0a2a]/80 hover:bg-[#7042f8]/30 text-center text-gray-100 font-medium cursor-pointer rounded-lg border border-[#7042f88b] transition-colors"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full max-w-[320px] sm:max-w-[380px] flex justify-center items-center"
      >
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 p-6 rounded-2xl border border-[#7042f8]/30 bg-[#09041d]/60 backdrop-blur-sm">
          {relevantIcons.map((icon) => (
            <div
              key={icon.name}
              className="flex flex-col items-center justify-center gap-1.5"
            >
              <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-[#030014]/80 border border-[#7042f8]/25 p-2.5">
                <Image
                  src={icon.src}
                  alt={icon.name}
                  width={36}
                  height={36}
                  className={`max-h-full max-w-full object-contain ${
                    icon.invert ? "brightness-0 invert" : ""
                  }`}
                />
              </div>
              <span className="text-[11px] text-gray-300 text-center">
                {icon.name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;