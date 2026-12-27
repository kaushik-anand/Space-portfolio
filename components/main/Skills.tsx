import React from "react";
import {
  Backend_skill,
  Frontend_skill,
  Skill_data,
} from "@/constants/index";
import SkillDataProvider from "../sub/SkillDataProvider";
import SkillText from "../sub/SkillText";

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-10 w-full relative overflow-hidden py-16 md:py-20 px-4 md:px-10 max-w-6xl mx-auto z-[20]"
    >
      <SkillText />

      <div className="w-full flex flex-col gap-10">
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm uppercase tracking-widest text-purple-300/90 font-semibold">
            Frontend &amp; UI
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 md:gap-8 w-full max-w-4xl place-items-center">
            {Skill_data.map((skill, index) => (
              <SkillDataProvider
                key={skill.skill_name}
                src={skill.Image}
                width={skill.width}
                height={skill.height}
                index={index}
                name={skill.skill_name}
                invert={skill.invert}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm uppercase tracking-widest text-purple-300/90 font-semibold">
            Languages &amp; Core CS
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 w-full max-w-4xl place-items-center">
            {Frontend_skill.map((skill, index) => (
              <SkillDataProvider
                key={skill.skill_name}
                src={skill.Image}
                width={skill.width}
                height={skill.height}
                index={index}
                name={skill.skill_name}
                invert={skill.invert}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm uppercase tracking-widest text-purple-300/90 font-semibold">
            Backend &amp; Tools
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 w-full max-w-4xl place-items-center">
            {Backend_skill.map((skill, index) => (
              <SkillDataProvider
                key={skill.skill_name}
                src={skill.Image}
                width={skill.width}
                height={skill.height}
                index={index}
                name={skill.skill_name}
                invert={skill.invert}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none w-full h-full absolute inset-0 z-[-10] opacity-25 flex items-center justify-center"
      >
        <video
          className="w-full h-full object-cover"
          preload="none"
          playsInline
          loop
          muted
          autoPlay
          src="/cards-video.webm"
        />
      </div>
    </section>
  );
};

export default Skills;
