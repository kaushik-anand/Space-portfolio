import React from "react";

const highlights = [
  "Thousands of orders shipped across India",
  "8-figure (₹) revenue in the first year",
  "A team of 10, led from Pune",
  "Self-funded from our own savings",
  "Havvok Helping Hands: our ongoing program providing meals and sanitary pads to people in need",
];

const leadershipAreas = [
  "Direction, growth and team",
  "Shopify store and technology",
  "Meta ads and performance marketing",
  "WhatsApp and email marketing",
  "Dashboards and automation for operations",
];

const Havvok = () => {
  return (
    <section
      id="havvok"
      className="flex flex-col items-center py-16 md:py-24 px-4 md:px-10 z-[20] w-full max-w-6xl mx-auto"
    >
      <div className="w-full rounded-2xl p-6 sm:p-10 md:p-12 border border-[#7042f8]/50 bg-gradient-to-br from-[#0e0628]/95 via-[#09041d]/95 to-[#061224]/95 backdrop-blur-md shadow-2xl shadow-[#2A0E61]/40">
        <div className="flex flex-col items-start gap-3 mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Building Havvok
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl font-medium text-white">
            Heavyweight oversized streetwear. Not for everyone.
          </p>
          <p className="text-base md:text-lg text-gray-300 max-w-3xl leading-relaxed mt-1">
            Havvok is an Indian D2C streetwear brand built around heavyweight
            fabric, bold graphics and limited drops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-8">
          <div className="rounded-xl p-6 border border-[#2A0E61] bg-[#030014]/60">
            <h3 className="text-sm uppercase tracking-widest text-purple-300 font-semibold mb-4">
              Highlights
            </h3>
            <ul className="space-y-3 text-sm md:text-base text-gray-200 leading-relaxed">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl p-6 border border-[#2A0E61] bg-[#030014]/60">
            <h3 className="text-sm uppercase tracking-widest text-cyan-300 font-semibold mb-4">
              What I lead
            </h3>
            <ul className="space-y-3 text-sm md:text-base text-gray-200 leading-relaxed">
              {leadershipAreas.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <a
            href="https://havvok.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-3 text-base font-semibold text-white button-primary border border-[#7042f88b] rounded-lg transition-colors"
          >
            Visit Havvok
          </a>
        </div>
      </div>
    </section>
  );
};

export default Havvok;
