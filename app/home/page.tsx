"use client";

import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaGithub, FaTwitter } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

export default function Home() {
  return (
    <div className="bg-[#0f172a] text-white flex items-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto gap-24 flex flex-col lg:flex-row items-center justify-between pt-10">
        {/* LEFT SIDE */}
        <div className="max-w-xl">
          <div className="space-y-6">
            {/* Name */}
            <h1 className="text-4xl font-bold">Nazrawi Munea</h1>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed flex text-md">
              Building scalable, responsive web applications with React, Next.js
              and TypeScript. Focused on creating intuitive user experiences and
              solving real-world problems.
            </p>

            {/* Technologies */}
            <p className="text-gray-400 font-bold leading-relaxed text-sm/12 pt-4">
              REACT.JS · NEXT.JS · TYPESCRIPT · JAVASCRIPT
              <br />
              MATERIAL UI · MANTINE UI · TAILWIND CSS
            </p>

            {/* Buttons */}
            <div className="flex gap-4 pt-2">
              <Link href="/about">
                <button className="button px-3 py-1 bg-gray-200 text-black rounded-md hover:bg-white transition">
                  View My Work
                </button>
              </Link>

              <Link href="https://linkedin.com/in/nazrawimunea" target="_blank">
                <button className="button px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 transition">
                  Download Resume
                </button>
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex gap-6 mt-5 pt-3">
              <Link href="https://linkedin.com/in/nazrawimunea" target="_blank">
                <SocialIcon icon={<FaLinkedinIn />} />
              </Link>
              <Link href="https://github.com/nazrawimedhin" target="_blank">
                <SocialIcon icon={<FaGithub />} />
              </Link>
              <Link href="https://twitter.com/@MedhinNazrawi" target="_blank">
                <SocialIcon icon={<FaTwitter />} />
              </Link>
              <Link href="mailto:nazrawimedhin@gmail.com" target="_blank">
                <SocialIcon icon={<IoIosMail />} />
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="flex items-center justify-center">
          {/* Profile Image */}
          <div className="relative w-75 h-85 overflow-hidden">
            <Image
              src="/assets/profile-portrait-4.png"
              alt="profile"
              fill
              className="object-cover"
            />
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
