"use client";

import { Socials } from "@/constants/index";
import Image from "next/image";
import React, { useState } from "react";

const navLinks = [
  { href: "#about-me", label: "About me" },
  { href: "#skills", label: "Skills" },
  { href: "#Experience", label: "Experience" },
  { href: "#Certificates", label: "Certifications" },
  { href: "#myProjects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#030014]/85 backdrop-blur-md z-50 px-4 md:px-10 border-b border-[#7042f8]/20">
      <div className="w-full h-full max-w-7xl flex flex-row items-center justify-between m-auto">
        <a
          href="#about-me"
          onClick={handleLinkClick}
          className="flex flex-row items-center gap-2.5 shrink-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 text-white font-bold text-sm tracking-tight shadow-md shadow-purple-900/40 border border-white/15">
            KA
          </span>
          <span className="font-semibold text-sm md:text-base text-gray-100 whitespace-nowrap">
            Kaushik Anand
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center"
        >
          <div className="flex items-center justify-between gap-6 border border-[#7042f861] bg-[#030014]/80 px-6 py-2 rounded-full text-sm text-gray-200">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="cursor-pointer hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="flex flex-row items-center gap-4">
          <div className="flex flex-row items-center gap-3.5">
            {Socials.map((social) => (
              <a
                href={social.URL}
                key={social.name}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src={social.src}
                  alt={social.name}
                  width={22}
                  height={22}
                  className={social.invert ? "brightness-0 invert" : ""}
                />
              </a>
            ))}
          </div>

          <button
            id="menu-button"
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden text-gray-200 hover:text-white focus:outline-none p-1"
            onClick={handleMenuToggle}
          >
            {isMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden fixed top-[65px] left-0 w-full bg-[#030014]/95 backdrop-blur-lg border-b border-[#7042f8]/30 px-6 py-4 shadow-2xl shadow-black/60 text-gray-100 flex flex-col items-center gap-2 z-50"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="w-full max-w-xs text-center cursor-pointer py-2.5 rounded-lg hover:bg-[#7042f8]/20 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
