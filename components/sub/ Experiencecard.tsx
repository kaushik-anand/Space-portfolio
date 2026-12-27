import Image from "next/image";
import React from "react";

interface Props {
  src: string;
  title: string;
  description: string;
  certificateLink: string;
}

const ExperienceCard = ({
  src,
  title,
  description,
  certificateLink,
}: Props) => {
  return (
    <article className="w-full max-w-2xl rounded-xl overflow-hidden shadow-lg border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm">
      <div className="relative aspect-video w-full overflow-hidden bg-[#030014] border-b border-[#2A0E61]">
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 672px"
          className="object-cover"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl md:text-2xl font-semibold text-white leading-tight">
          {title}
        </h3>
        <p className="mt-3 text-gray-300 text-sm md:text-base leading-relaxed">
          {description}
        </p>
        {certificateLink && (
          <a
            href={certificateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center text-white text-sm md:text-base font-medium px-5 py-2.5 rounded-lg bg-[#7042f8]/25 hover:bg-[#7042f8]/45 border border-[#7042f88b] transition-colors"
          >
            View Certificate
          </a>
        )}
      </div>
    </article>
  );
};

export default ExperienceCard;
