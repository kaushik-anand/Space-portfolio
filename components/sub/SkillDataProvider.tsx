"use client";

import React from "react";
import Image from "next/image";

interface Props {
  src: string;
  width: number;
  height: number;
  index: number;
  name: string;
  invert?: boolean;
}

const SkillDataProvider: React.FC<Props> = ({
  src,
  width,
  height,
  name,
  invert = false,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 group w-24">
      <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-[#0b0620]/70 border border-[#7042f8]/25 p-2.5 transition-transform duration-200 group-hover:scale-110 group-hover:border-[#7042f8]/70">
        <Image
          src={src}
          width={width}
          height={height}
          alt={name}
          className={`max-h-full max-w-full object-contain ${
            invert ? "brightness-0 invert" : ""
          }`}
        />
      </div>
      <span className="text-xs text-gray-300 text-center font-medium leading-tight">
        {name}
      </span>
    </div>
  );
};

export default SkillDataProvider;
