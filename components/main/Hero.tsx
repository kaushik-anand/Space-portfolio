import React from "react";
import HeroContent from "@/components/sub/ HeroContent";

const Hero = () => {
  return (
    <section
      className="relative flex flex-col min-h-[90vh] w-full overflow-hidden"
      id="about-me"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="rotate-180 absolute top-[-220px] md:top-[-340px] h-full w-full left-0 z-[1] object-cover opacity-80"
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#030014]/70 via-[#030014]/55 to-[#030014]"
      />
      <HeroContent />
    </section>
  );
};

export default Hero;