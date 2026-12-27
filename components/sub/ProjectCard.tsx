import Image from "next/image";
import React from "react";

interface Props {
  src: string;
  title: string;
  description: string;
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  demoLabel?: string;
}

const ProjectCard = ({
  src,
  title,
  description,
  techStack,
  demoUrl,
  githubUrl,
  demoLabel = "Live Demo",
}: Props) => {
  return (
    <article className="flex flex-col h-full rounded-xl overflow-hidden shadow-lg border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:border-[#7042f88b]">
      <div className="relative aspect-video w-full overflow-hidden bg-[#030014] border-b border-[#2A0E61]">
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm text-gray-300 leading-relaxed flex-1">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#7042f8]/15 text-purple-200 border border-[#7042f8]/35"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-[#2A0E61]/70">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#7042f8]/25 hover:bg-[#7042f8]/45 border border-[#7042f88b] rounded-lg transition-colors"
            >
              {demoLabel}
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-100 bg-[#0f0a2a] hover:bg-[#7042f8]/30 border border-[#7042f88b] rounded-lg transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
