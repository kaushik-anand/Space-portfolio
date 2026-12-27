"use client";

import React from "react";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/components/sub/utils/motion";
import Image from "next/image";

const Encryption = () => {
  return (
    <section
      aria-label="Performance and security"
      className="flex flex-col relative items-center justify-center min-h-[420px] md:min-h-[560px] w-full overflow-hidden py-16 px-4"
    >
      <div className="relative z-[20] mb-8">
        <motion.h2
          variants={slideInFromTop}
          className="text-3xl md:text-[40px] font-medium text-center text-gray-200"
        >
          Performance
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            {" "}
            &amp;{" "}
          </span>
          Security
        </motion.h2>
      </div>

      <div className="flex flex-col items-center justify-center relative z-[20] w-auto h-auto">
        <div className="flex flex-col items-center group cursor-pointer w-auto h-auto">
          <Image
            src="/LockTop.png"
            alt="Lock top"
            width={50}
            height={50}
            className="w-[50px] translate-y-5 transition-all duration-200 group-hover:translate-y-11"
          />
          <Image
            src="/LockMain.png"
            alt="Lock main"
            width={70}
            height={70}
            className="z-10"
          />
        </div>

        <div className="Welcome-box px-[15px] py-[4px] z-[20] border my-[20px] border-[#7042f88b] opacity-[0.95] bg-[#030014]/60">
          <span className="Welcome-text text-[12px]">Encryption</span>
        </div>
      </div>

      <div className="relative z-[20] mt-6 px-[5px]">
        <p className="cursive text-[20px] font-medium text-center text-gray-300">
          Secure your data with end-to-end encryption
        </p>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none w-full h-full flex items-center justify-center absolute inset-0 opacity-60"
      >
        <video
          loop
          muted
          autoPlay
          playsInline
          preload="none"
          className="w-full h-full object-cover"
          src="/encryption.webm"
        />
      </div>
    </section>
  );
};

export default Encryption;