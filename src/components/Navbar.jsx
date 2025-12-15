"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Find Jobs");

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
    <nav className="bg-white border-b border-secondary-black/20 px-6 py-4">
      <div className="max-w-[1620px] mx-auto flex items-center justify-between gap-8">
        {/* Logo */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center">
            <Image
              src="/home/logo.png"
              alt="Logo"
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6 flex-1">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => setActiveLink(link)}
              className={`text-sm tracking-normal whitespace-nowrap font-medium transition-colors ${activeLink === link
                  ? "text-primary-blue font-semibold"
                  : "text-secondary-black/70 hover:text-secondary-black"
                }`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Search Bar  */}
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                `<svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.2499 16.2707L13.6565 13.6773" stroke="#737A91" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                  <path d="M12.8476 6.81944C12.8428 8.23721 12.3401 9.60824 11.4273 10.6931C10.5145 11.778 9.24967 12.5077 7.85361 12.755C6.45756 13.0022 5.01902 12.7512 3.78919 12.0458C2.55936 11.3403 1.61641 10.2253 1.12498 8.89545C0.633559 7.56556 0.624896 6.1053 1.10051 4.76967C1.57611 3.43405 2.50577 2.30794 3.72714 1.58797C4.94851 0.868 6.38397 0.599947 7.78286 0.830597C9.18175 1.06125 10.4552 1.77595 11.3808 2.84991" stroke="#737A91" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                </svg>`
          
            </div>
            <input
              type="text"
              placeholder="Job Title, Company, or Keywords"
              className="w-full pl-10 pr-4 py-2.5 bg-primary-blue/5 rounded-lg text-sm text-secondary-black/70 placeholder-secondary-black/50 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:bg-white"
            />
          </div>
        </div>

        {/* Resume Builder Button */}
        <button className="bg-primary-blue hover:bg-primary-blue/90 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
          Resume Builder
        </button>

        {/* Profile Picture */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary-black/20">
            <Image
              src="/home/profileavatar.png"
              alt="Profile"
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

