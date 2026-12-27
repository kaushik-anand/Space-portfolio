import React from "react";

const skillGroups = [
  {
    title: "E-commerce",
    items: [
      "Shopify",
      "Liquid",
      "conversion optimisation",
      "checkout",
      "site speed",
    ],
  },
  {
    title: "Marketing",
    items: [
      "Meta ads",
      "WhatsApp marketing",
      "email marketing",
      "affiliate marketing",
    ],
  },
  {
    title: "Operations",
    items: [
      "D2C operations",
      "shipping",
      "reducing returns to origin",
      "unit economics",
    ],
  },
  {
    title: "Development",
    items: [
      "JavaScript",
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "Python",
      "Git",
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-8 w-full relative overflow-hidden py-14 md:py-20 px-4 md:px-10 max-w-6xl mx-auto z-[20]"
    >
      <h2 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-center">
        Skills
      </h2>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl p-6 border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm shadow-lg"
          >
            <h3 className="text-sm uppercase tracking-widest text-purple-300 font-semibold mb-4">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-sm font-medium px-3 py-1.5 rounded-full bg-[#7042f8]/15 text-gray-100 border border-[#7042f8]/35"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
