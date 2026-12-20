import Header from "@/components/header";
import Image from "next/image";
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
    <div className="bg-[#0f172a] min-h-screen">
      <Header />
      <div className="bg-[#0f172a] text-white flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto gap-24 flex flex-col lg:flex-row items-center justify-between">
          {/* LEFT SIDE */}
          <div className="max-w-xl mx-6 pt-4">
            <div className="space-y-6">
              {/* TITLE & Name */}
              <div className="flex flex-col gap-2">
                <span className="text-sm uppercase tracking-widest text-green-400">
                  Frontend Developer
                </span>
                <h1 className="text-4xl font-bold text-slate-100">
                  Nazrawi Munea
                </h1>
              </div>

              {/* Description */}
              <p className="text-slate-300 leading-relaxed flex text-md">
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
                <p className="text-md font-semibold text-slate-100">My Featured Project</p>
                <p className="text-sm mt-2 text-slate-300">
                  <strong>TemariShare</strong> - Real-world student resource
                  sharing platform, built with MERN stack.
                  <br />
                  <span className="text-lg text-green-400">3K+</span> monthly
                  users
                </p>

                <div className="flex text-sm mt-1 text-green-400">
                  <a
                    href="https://temarishare.com"
                    className="hover:text-green-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Site
                  </a>

                  <a
                    href="https://github.com/nazrawimedhin/temarishare"
                    className="ml-5 hover:text-green-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <a href="/projects">
                  <div className="button px-3 py-1 bg-slate-100 text-black hover:bg-[#0f172a] hover:text-slate-100 rounded-md transition">
                    View All Projects
                  </div>
                </a>

                <a
                  href="https://drive.google.com/uc?export=download&id=1i1McluE-fjIpX4NfOCHcPhjjDTzPnnTZ"
                  download
                  target="_blank"
                >
                  <div className="button px-3 py-1 border border-green-400 text-green-400 rounded-md hover:bg-green-400 hover:text-black transition">
                    Download Resume
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="grid place-items-center">
            {/* Profile Image */}
            <div className="relative w-75 h-85 mr-5 overflow-hidden">
              <Image
                src="/assets/profile-portrait-5.png"
                alt="profile"
                fill
                className="object-cover"
              />
            </div>
            {/* Social Icons */}
            <div className="flex gap-6 mt-8 pt-3">
              <a href="https://linkedin.com/in/nazrawimunea" target="_blank">
                <SocialIcon icon={<FaLinkedinIn />} />
              </a>
              <a href="https://github.com/nazrawimedhin" target="_blank">
                <SocialIcon icon={<FaGithub />} />
              </a>
              <a href="https://x.com/@MedhinNazrawi" target="_blank">
                <SocialIcon icon={<FaXTwitter />} />
              </a>
              <a href="mailto:nazrawimedhin1@gmail.com" target="_blank">
                <SocialIcon icon={<IoIosMail />} />
              </a>
            </div>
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
