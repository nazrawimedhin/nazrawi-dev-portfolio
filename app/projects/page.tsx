"use client";

import Image from "next/image";
import { useState } from "react";

export default function Projects() {
  const [active, setActive] = useState("All");

  const categories = ["All", "Full-Stack", "UI/UX", "Systems"];

  const projects = [
    {
      title: "Temari Share",
      category: "Full-Stack",
      technologies: ["Next", "Node.js", "Mantine", "Tailwind CSS"],
      image: "/assets/project-1.png",
      description:
        "A full-stack educational resource sharing platform helping Ethiopian university students discover and share academic materials.",
      link: "https://temarishare.com",
      github: "private",
    },
    {
      title: "Contract Manager",
      category: "Full-Stack",
      technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
      image: "/assets/project-2.png",
      description:
        "A modern web application for a software development company in Addis Ababa to manage contracts of their employees.",
      link: "https://perago-contract-manager.vercel.app",
      github: "https://github.com/nazrawimedhin/perago-contract-manager",
    },
    {
      title: "Real Estate Website",
      category: "UI/UX",
      technologies: ["React", "Figma", "Adobe XD"],
      image: "/assets/project-3.png",
      description:
        "A UI/UX focused website for a real estate company in Hawassa, featuring a modern user interface.",
      link: "flintstone-real-estate.vercel.app",
      github: "https://github.com/nazrawimedhin/flintstone-real-estate",
    },
  ];

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="bg-[#0f172a] text-white min-h-screen pt-10">
      <div className="max-w-5xl mx-auto justify-center">
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row  lg:justify-between gap-6 mb-3">
          {/* Left */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-0.5 bg-white"></div>
            <div className="w-4 h-0.5 bg-white"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <p className="text-green-400 uppercase text-sm tracking-widest">
              Projects
            </p>
          </div>

          {/* nav / Right */}
          <div className="flex gap-6 ">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`text-green-400 text-sm uppercase tracking-widest cursor-pointer transition ${
                  active === cat ? "font-bold" : ""
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-2 max-w-5xl text-slate-300 md:text-md">
          A collection of projects showcasing my expertise in frontend
          development, from responsive web interfaces to real-world
          applications. Each project reflects my approach to intuitive design,
          clean architecture and problem solving.
        </p>

        {/* PROJECTS */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mt-7">
          {filtered.map((project, i) => (
            <div key={i}>
              <div className="group relative overflow-hidden rounded-lg">
                {/* Image */}
                <div className="relative w-full h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                </div>
              </div>

              <p className="text-base font-semibold mt-4">{project.title}</p>
              <p className="text-sm mt-2 text-slate-300">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-slate-800 text-slate-200 px-2 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <hr className="my-2 border-t border-gray-800" />

              <div className="text-sm text-green-400">
                <a href={project.link}>Live Site</a>
                <a
                  href={project.github}
                  className={`ml-4 ${project.github === "private" ? "pointer-events-none opacity-50 text-slate-400" : ""}`}
                >
                  Github
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
