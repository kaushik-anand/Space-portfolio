import React from "react";

const Education = () => {
  return (
    <section
      id="education"
      className="flex flex-col items-center py-12 md:py-16 px-4 md:px-10 z-[20] w-full max-w-4xl mx-auto"
    >
      <h2 className="text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-6 text-center">
        Education
      </h2>
      <div className="w-full rounded-xl p-6 border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm shadow-lg text-center">
        <p className="text-base md:text-lg font-medium text-white">
          B.Tech, MIT World Peace University, Pune
        </p>
      </div>
    </section>
  );
};

export default Education;
