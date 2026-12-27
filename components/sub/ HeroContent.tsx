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

const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="relative flex flex-col-reverse md:flex-row items-center justify-center gap-8 md:gap-10 px-6 sm:px-10 md:px-20 pt-28 md:pt-36 pb-12 w-full max-w-7xl mx-auto z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-4 md:gap-5 justify-center text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-3 border border-[#7042f88b] opacity-[0.95] bg-[#030014]/60"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-4 w-4 md:h-5 md:w-5" />
          <span className="Welcome-text text-[13px]">
            Welcome to my portfolio!
          </span>
        </motion.div>

        <motion.h1
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 mt-2 text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-[620px] leading-tight"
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
          I&apos;m experienced in Java, JavaScript, C++, and proficient in
          machine learning, React, and Angular. I have a strong foundation in
          programming, software development, and algorithms &amp; data
          structures. Passionate about building impactful, user-focused
          software.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-wrap items-center gap-4 mt-2"
        >
          <a
            href="#myProjects"
            className="px-6 py-2.5 button-primary text-center text-white font-medium cursor-pointer rounded-lg border border-[#7042f88b] transition-colors"
          >
            View My Projects
          </a>
          <a
            href="/Kaushik_Anand_Resume.pdf"
            download
            className="px-6 py-2.5 bg-[#0f0a2a]/80 hover:bg-[#7042f8]/30 text-center text-gray-100 font-medium cursor-pointer rounded-lg border border-[#7042f88b] transition-colors"
          >
            Download CV
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[540px] flex justify-center items-center"
      >
        <Image
          src="/mainIconsdark.svg"
          alt="Illustration of software engineering and web technology icons"
          height={540}
          width={540}
          priority
          className="w-full h-auto"
        />
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;