import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="flex flex-col items-center py-14 md:py-20 px-4 md:px-10 z-[20] w-full max-w-4xl mx-auto"
    >
      <h2 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-8 text-center">
        About Me
      </h2>
      <div className="w-full rounded-xl p-6 md:p-10 border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm shadow-lg space-y-5 text-base md:text-lg text-gray-200 leading-relaxed">
        <p>
          I&apos;m a founder with a developer&apos;s background. I spent my
          college years doing affiliate marketing and working as a web
          developer, which taught me how to sell online and how to build what
          sells.
        </p>
        <p>
          I started Havvok in the final year of my B.Tech, alongside Karan Singh
          and Priyam Pranshu, with our own savings. Today I lead the brand and
          its team of 10. I set the direction, and I stay hands-on with the
          website, performance marketing and the systems that run the business.
        </p>
      </div>
    </section>
  );
};

export default About;
