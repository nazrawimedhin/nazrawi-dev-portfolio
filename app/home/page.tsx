"use client";

import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import {
  SiJavascript,
  SiMantine,
  SiMui,
  SiNextdotjs,
  SiReact,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export default function Home() {
  return (
    <div className="bg-[#0f172a] text-white flex items-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto gap-24 flex flex-col lg:flex-row items-center justify-between">
        {/* LEFT SIDE */}
        <div className="max-w-xl pt-5">
          <div className="space-y-6">
            {/* TITLE & Name */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font- uppercase tracking-widest text-green-400">
                Frontend Developer
              </span>
              <h1 className="text-4xl font-bold">Nazrawi Munea</h1>
            </div>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed flex text-md">
              I develop responsive, user-focused web applications using React,
              Next.js and TypeScript, turning ideas into practical products.
            </p>

            {/* Technologies */}
            <div className="flex gap-4">
              <span>
                <SiReact size={20} color="61DAFB" />
              </span>
              <span>
                <SiNextdotjs size={20} color="FFFFFF" />
              </span>
              <span>
                <SiTypescript size={20} color="3178C6" />
              </span>
              <span>
                <SiJavascript size={20} color="F7DF1E" />
              </span>
              <span>
                <SiMui size={20} color="007FFF" />
              </span>
              <span>
                <SiShadcnui size={20} color="FFFFFF" />
              </span>
              <span>
                <SiMantine size={20} color="339AF0" />
              </span>
              <span>
                <SiTailwindcss size={20} color="06B6D4" />
              </span>
            </div>

            <div className="pt-8">
              <p className="text-md font-semibold">My Featured Project</p>
              <p className="text-sm mt-2 text-gray-400">
                <strong>TemariShare</strong> - Real-world student resource
                sharing platform, built with MERN stack.
                <br />
                <span className="text-lg text-green-400">4K+</span> monthly
                users
              </p>

              <div className="text-sm mt-2 text-green-400">
                <a href="https://temarishare.com" target="_blank" rel="noopener noreferrer">
                  Live Site
                </a>
                <a href="https://github.com/nazrawimedhin/temarishare" className="ml-4" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <Link href="/projects">
                <button className="button px-3 py-1 bg-gray-200 text-black rounded-md hover:bg-white transition">
                  View All Projects
                </button>
              </Link>

              <Link href="https://linkedin.com/in/nazrawimunea" target="_blank">
                <button className="button px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 transition">
                  Download Resume
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="grid place-items-center">
          {/* Profile Image */}
          <div className="relative w-75 h-85 overflow-hidden">
            <Image
              src="/assets/profile-portrait-5.png"
              alt="profile"
              fill
              className="object-cover"
            />
          </div>
          {/* Social Icons */}
          <div className="flex gap-6 mt-8 pt-3">
            <Link href="https://linkedin.com/in/nazrawimunea" target="_blank">
              <SocialIcon icon={<FaLinkedinIn />} />
            </Link>
            <Link href="https://github.com/nazrawimedhin" target="_blank">
              <SocialIcon icon={<FaGithub />} />
            </Link>
            <Link href="https://x.com/@MedhinNazrawi" target="_blank">
              <SocialIcon icon={<FaXTwitter />} />
            </Link>
            <Link href="mailto:nazrawimedhin@gmail.com" target="_blank">
              <SocialIcon icon={<IoIosMail />} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable Social Button */
function SocialIcon({ icon: icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-9 h-9 border border-gray-400 rounded-full flex items-center justify-center text-gray-300 hover:bg-white hover:text-black transition cursor-pointer">
      {icon}
    </div>
  );
}
