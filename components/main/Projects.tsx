import React from "react";
import ProjectCard from "../sub/ProjectCard";

const projects = [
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
      className="flex flex-col items-center py-16 md:py-20 px-4 md:px-10 z-[30] w-full max-w-7xl mx-auto"
      id="myProjects"
    >
      <h2 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-12 text-center">
        My Projects
      </h2>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
