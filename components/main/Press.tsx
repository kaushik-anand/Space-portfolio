import React from "react";

interface PressItem {
  title: string;
  source: string;
  description: string;
  url: string;
}

const pressItems: PressItem[] = [
  {
    title:
      "How Three Final-Year MIT Students Built One of India's Fastest-Growing Streetwear Brands",
    source: "Republic News India on Medium, February 2025",
    description:
      "The story of how Havvok started while Karan Singh, Priyam Pranshu and I were studying at MIT World Peace University, Pune.",
    url: "https://medium.com/republic-news-india/how-three-final-year-mit-students-built-one-of-indias-fastest-growing-streetwear-brands-029d891509d5",
  },
];

const Press = () => {
  return (
    <section
      id="press"
      className="flex flex-col items-center py-14 md:py-20 px-4 md:px-10 z-[20] w-full max-w-6xl mx-auto"
    >
      <h2 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-10 text-center">
        Featured In
      </h2>

      <div
        className={`w-full grid gap-6 ${
          pressItems.length === 1
            ? "grid-cols-1 max-w-3xl"
            : "grid-cols-1 md:grid-cols-2"
        }`}
      >
        {pressItems.map((item) => (
          <article
            key={item.url}
            className="flex flex-col h-full rounded-xl p-6 md:p-8 border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#7042f88b]"
          >
            <p className="text-xs md:text-sm font-medium uppercase tracking-wider text-cyan-300/90 mb-3">
              {item.source}
            </p>
            <h3 className="text-xl md:text-2xl font-semibold text-white leading-snug">
              {item.title}
            </h3>
            <p className="mt-3 text-sm md:text-base text-gray-300 leading-relaxed flex-1">
              {item.description}
            </p>
            <div className="mt-6">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#7042f8]/25 hover:bg-[#7042f8]/45 border border-[#7042f88b] rounded-lg transition-colors"
              >
                Read Article
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Press;
