import React from "react";
import ExperienceCard from "../sub/ Experiencecard";

const Experience = () => {
  return (
    <section
      className="flex flex-col items-center justify-center py-16 md:py-20 px-4 md:px-10 z-[30] w-full max-w-6xl mx-auto"
      id="Experience"
    >
      <h2 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-12 text-center">
        My Experience
      </h2>
      <div className="w-full flex flex-col items-center justify-center">
        <ExperienceCard
          src="/Experience.png"
          title="Front-End Developer Intern at Amigo Models"
          description="Optimized rendering, enhanced performance by 30%. Utilized HTML5, CSS3, and JavaScript. Engaged in debugging and responsive interface development."
          certificateLink="https://drive.google.com/file/d/19SLip8XyDohASQKC5FUiPzp9_tzxAD_k/view?usp=sharing"
        />
      </div>
    </section>
  );
};

export default Experience;
