"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "../sub/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";

const SkillText = () => {
  return (
    <div className="w-full h-auto flex flex-col items-center justify-center">
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-3 border border-[#7042f88b] opacity-[0.95] bg-[#030014]/60"
      >
        <SparklesIcon className="text-[#b49bff] mr-[10px] h-4 w-4 md:h-5 md:w-5" />
        <span className="Welcome-text text-[13px]">Tech Enthusiast</span>
      </motion.div>
      <motion.h2
        variants={slideInFromLeft(0.5)}
        className="text-3xl md:text-[40px] text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold mt-4 text-center mb-3"
      >
        Working with Modern Technologies
      </motion.h2>
      <motion.p
        variants={slideInFromRight(0.5)}
        className="cursive text-[20px] text-gray-200 mb-2 text-center"
      >
        Innovating with code, shaping futures.
      </motion.p>
    </div>
  );
};

export default SkillText;