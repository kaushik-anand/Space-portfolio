import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#030014]/90 border-t border-[#7042f8]/20 text-gray-300 px-4 md:px-10 py-10 relative z-[30]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm md:text-base text-center md:text-left">
          &copy; {currentYear} Kaushik Anand. All rights reserved.
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-5 text-sm"
        >
          <a href="#about" className="hover:text-cyan-300 transition-colors">
            About
          </a>
          <a href="#havvok" className="hover:text-cyan-300 transition-colors">
            Havvok
          </a>
          <a
            href="#experience"
            className="hover:text-cyan-300 transition-colors"
          >
            Experience
          </a>
          <a href="#projects" className="hover:text-cyan-300 transition-colors">
            Projects
          </a>
          <a href="#press" className="hover:text-cyan-300 transition-colors">
            Press
          </a>
          <a href="#contact" className="hover:text-cyan-300 transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <a
            href="https://github.com/kaushik-anand"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/kaushik-anand1724/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
