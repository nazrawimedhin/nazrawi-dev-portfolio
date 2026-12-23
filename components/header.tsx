"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {

  const nav = [
    { name: "HOME", href: "/" },
    { name: "PROJECTS", href: "/projects" },
    { name: "EXPERIENCE", href: "/experience" },
    { name: "CONTACT", href: "/contact" },
  ];

  const [active, setActive] = useState("HOME");

  return (
    <div className="bg-[#0f172a] text-white flex items-center overflow-hidden">
      <div className="max-w-7xl flex sm:mx-auto mx-6 gap-20 sm:gap-55 lg:gap-57 py-8 items-center justify-between">

        {/* Small heading */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-0.5 bg-white"></div>
          <div className="w-4 h-0.5 bg-white"></div>
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <p className="uppercase text-sm tracking-widest text-green-400">
            Nazrawi&apos;s dev portfolio
          </p>
        </div>

        {/* Navigation */}
        <div className="hidden lg:flex space-x-10 items-center">
          {
            nav.map((item) => (
              <Link key={item.name} href={item.href} onClick={() => setActive(item.name)}>
                <p className={`text-sm tracking-widest text-green-400 ${active === item.name ? "font-bold" : ""}`}>{item.name}</p>
              </Link>
            ))
          }
          {/* <Link href="/about" onClick={() => setActive("ABOUT")}>
            <p className={`text-sm tracking-widest text-green-400 ${active === "ABOUT" ? "font-bold" : ""}`}>ABOUT</p>
          </Link>
          <Link href="/projects" onClick={() => setActive("PROJECTS")}>
            <p className={`text-sm tracking-widest text-green-400 ${active === "PROJECTS" ? "font-bold" : ""}`}>PROJECTS</p>
          </Link>
          <Link href="/skills" onClick={() => setActive("SKILLS")}>
            <p className={`text-sm tracking-widest text-green-400 ${active === "SKILLS" ? "font-bold" : ""}`}>SKILLS</p>
          </Link> */}
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden">
          <button className="text-green-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}
