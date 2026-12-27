import React from "react";
import ProjectCard from "../sub/ProjectCard";

const managedWebsites = [
  {
    name: "Sorta Club",
    url: "https://sorta.club",
    displayUrl: "sorta.club",
  },
  {
    name: "Thrillerrr",
    url: "https://thrillerrr.in",
    displayUrl: "thrillerrr.in",
  },
  {
    name: "Gharsoap",
    url: "https://gharsoaps.shop",
    displayUrl: "gharsoaps.shop",
  },
];

const technicalProjects = [
  {
    src: "/projects/legal-rag.jpg",
    title: "Legal Advisory ChatBot",
    description:
      "Deployed a RAG pipeline with the LLaMA2 LLM for Indian legal guidance, improving query efficiency by 30% and resource usage by 15%.",
    techStack: ["Python", "LLaMA2", "RAG", "LangChain"],
    demoUrl: "https://huggingface.co/spaces/kaushik-anand/Chatbot-legal-advice",
    githubUrl: "https://github.com/kaushik-anand",
    demoLabel: "HF Space",
  },
  {
    src: "/projects/sentiment-analysis.jpg",
    title: "Sentiment Analysis",
    description:
      "Analyzed 10k+ beauty product customer reviews with NLP, achieving 85% accuracy using Decision Trees and Random Forest classifiers.",
    techStack: ["Python", "NLP", "Scikit-learn", "ML"],
    githubUrl: "https://github.com/kaushik-anand/Sentimental-analysis",
  },
  {
    src: "/projects/gitgoogle.jpg",
    title: "GitGoogle",
    description:
      "Streamlined GitHub profile and repository search with a clean responsive interface, paginated repo listings, and developer insights.",
    techStack: ["Angular", "TypeScript", "GitHub API"],
    demoUrl: "https://fyle-internship-challenge-23-kaushik.vercel.app/",
    githubUrl: "https://github.com/kaushik-anand/fyle-internship-challenge-23",
    demoLabel: "Live Demo",
  },
];

const Projects = () => {
  return (
    <section
      className="flex flex-col items-center py-14 md:py-20 px-4 md:px-10 z-[20] w-full max-w-6xl mx-auto"
      id="projects"
    >
      <h2 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-12 text-center">
        Other Projects
      </h2>

      <div className="w-full mb-14">
        <h3 className="text-lg md:text-xl font-semibold text-gray-100 mb-6 text-center md:text-left">
          Websites I&apos;ve Built and Managed
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {managedWebsites.map((site) => (
            <a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between p-6 rounded-xl border border-[#2A0E61] bg-[#09041d]/80 backdrop-blur-sm shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#7042f88b] group"
            >
              <div>
                <h4 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {site.name}
                </h4>
                <p className="mt-1.5 text-sm text-purple-300/90">
                  {site.displayUrl}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center text-sm font-medium text-cyan-300 group-hover:underline">
                Visit site &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="w-full">
        <h3 className="text-lg md:text-xl font-semibold text-gray-100 mb-6 text-center md:text-left">
          Earlier Technical Work
        </h3>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {technicalProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
