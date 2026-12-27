import React from "react";

interface ExperienceItem {
  role: string;
  description?: string;
  certificateLink?: string;
}

const experiences: ExperienceItem[] = [
  {
    role: "Founder, Havvok",
    description:
      "Lead a team of 10 across product, marketing, technology and operations. Took the brand from a college idea to 8-figure (₹) revenue in its first year.",
  },
  {
    role: "Web Developer Intern, One Point Group",
  },
  {
    role: "Front-End Developer Intern, Amigo Models",
    description:
      "Worked on responsive interfaces and debugging with HTML, CSS and JavaScript.",
    certificateLink:
      "https://drive.google.com/file/d/19SLip8XyDohASQKC5FUiPzp9_tzxAD_k/view?usp=sharing",
  },
  {
    role: "Affiliate Marketer, during college",
    description: "Learned online selling, which later helped me launch Havvok.",
  },
];

const Experience = () => {
  return (
    <section
      className="flex flex-col items-center justify-center py-14 md:py-20 px-4 md:px-10 z-[20] w-full max-w-4xl mx-auto"
      id="experience"
    >
      <h2 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-10 text-center">
        Experience
      </h2>
      <div className="w-full flex flex-col gap-5">
        {experiences.map((item) => (
          <article
            key={item.role}
            className="w-full rounded-xl p-6 border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm shadow-lg transition-colors hover:border-[#7042f88b]"
          >
            <h3 className="text-lg md:text-xl font-semibold text-white">
              {item.role}
            </h3>
            {item.description && (
              <p className="mt-2 text-sm md:text-base text-gray-300 leading-relaxed">
                {item.description}
              </p>
            )}
            {item.certificateLink && (
              <a
                href={item.certificateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#7042f8]/25 hover:bg-[#7042f8]/45 border border-[#7042f88b] rounded-lg transition-colors"
              >
                View Certificate
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
