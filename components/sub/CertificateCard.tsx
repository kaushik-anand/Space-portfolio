import Image from "next/image";
import React from "react";

interface Props {
  src: string;
  title: string;
  description: string;
  certificateLink: string;
}

const CertificateCard = ({
  src,
  title,
  description,
  certificateLink,
}: Props) => {
  return (
    <article className="flex flex-col h-full rounded-xl overflow-hidden shadow-lg border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:border-[#7042f88b]">
      <div className="relative aspect-video w-full overflow-hidden bg-[#030014] border-b border-[#2A0E61]">
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-2"
        />
      </div>
      <div className="flex flex-col flex-1 p-5 text-center">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm text-gray-300 leading-relaxed flex-1">
          {description}
        </p>
        {certificateLink && (
          <div className="mt-5">
            <a
              href={certificateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-white text-sm font-medium py-2 px-5 bg-[#7042f8]/25 hover:bg-[#7042f8]/45 border border-[#7042f88b] rounded-lg transition-colors"
            >
              View Certificate
            </a>
          </div>
        )}
      </div>
    </article>
  );
};

export default CertificateCard;
