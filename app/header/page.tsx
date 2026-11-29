import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <div className="bg-[#0f172a] text-white justify-center">
      <div className="max-w-7xl mx-auto gap-30 flex py-8 justify-evenly">

        {/* Small heading */}
        <div className="max-w-xl flex items-center gap-3">
          <div className="w-10 h-0.5 bg-white"></div>
          <div className="w-4 h-0.5 bg-white"></div>
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <p className="uppercase text-sm tracking-widest text-green-400">
            Nazrawi&apos;s dev portfolio
          </p>
        </div>

        {/* Navigation */}
        <div className="flex space-x-10">
          <Link href="/home">
            <p className="text-sm tracking-widest text-green-400">HOME</p>
          </Link>
          <Link href="/about">
            <p className="text-sm tracking-widest text-green-400">ABOUT</p>
          </Link>
          <Link href="/projects">
            <p className="text-sm tracking-widest text-green-400">PROJECTS</p>
          </Link>
          <Link href="/skills">
            <p className="text-sm tracking-widest text-green-400">SKILLS</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
