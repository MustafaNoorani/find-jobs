"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Find Jobs");
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    "Find Jobs",
    "Top Companies",
    "Job Tracker",
    "My Calendar",
    "Documents",
    "Messages",
    "Notifications",
  ];

  return (
    <nav className="bg-white border-b border-secondary-black/20 px-4 md:px-6 py-4">
      <div className="max-w-[1620px] mx-auto flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/home/logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="rounded-lg"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => setActiveLink(link)}
              className={`text-sm font-medium transition-colors ${
                activeLink === link
                  ? "text-primary-blue font-semibold"
                  : "text-secondary-black/70 hover:text-secondary-black"
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Search Bar (Desktop) */}
        <div className="hidden lg:flex flex-1 max-w-md">
          <div className="relative w-full">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2"
              width="17"
              height="18"
              viewBox="0 0 17 18"
              fill="none"
            >
              <path
                d="M16.2499 16.2707L13.6565 13.6773"
                stroke="#737A91"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M12.8476 6.81944C12.8476 10.0161 10.2561 12.6076 7.05944 12.6076C3.86279 12.6076 1.2713 10.0161 1.2713 6.81944C1.2713 3.62279 3.86279 1.0313 7.05944 1.0313C10.2561 1.0313 12.8476 3.62279 12.8476 6.81944Z"
                stroke="#737A91"
                strokeWidth="1.5"
              />
            </svg>

            <input
              type="text"
              placeholder="Job Title, Company, or Keywords"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-primary-blue/5 text-sm focus:ring-2 focus:ring-primary-blue outline-none"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:block bg-primary-blue text-white px-4 py-2 rounded-lg text-sm font-medium">
            Resume Builder
          </button>

          {/* Profile */}
          <Image
            src="/home/profileavatar.png"
            alt="Profile"
            width={40}
            height={40}
            className="rounded-full border"
          />

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
          >
            <span className="block w-5 h-0.5 bg-black mb-1"></span>
            <span className="block w-5 h-0.5 bg-black mb-1"></span>
            <span className="block w-5 h-0.5 bg-black"></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-4 px-4 pb-4">
          {/* Search */}
          <input
            type="text"
            placeholder="Search jobs..."
            className="w-full px-4 py-2 rounded-lg bg-primary-blue/5 text-sm outline-none"
          />

          {/* Links */}
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => {
                setActiveLink(link);
                setMenuOpen(false);
              }}
              className={`block w-full text-left text-sm font-medium ${
                activeLink === link
                  ? "text-primary-blue"
                  : "text-secondary-black/70"
              }`}
            >
              {link}
            </button>
          ))}

          {/* Resume Button */}
          <button className="w-full bg-primary-blue text-white py-2 rounded-lg text-sm font-medium">
            Resume Builder
          </button>
        </div>
      )}
    </nav>
  );
}
