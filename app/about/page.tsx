import Image from "next/image";
import Link from "next/link";

const education = [
  {
    id: 1,
    institution: "Addis Ababa Science and Technology University",
    degree: "Bachelor of Engineering — Electrical and Computer Engineering",
    duration: "Sep 2019 – Jun 2024",
    logo: "/images/aastu.png",
    description:
      "Five-year ECE degree focused on programming, AI, and control systems. Built a 2-DOF robotic arm and mentored GDSC developers.",
    link: "/about/education/aastu",
  },
  {
    id: 2,
    institution: "African Leadership Experience (ALX)",
    degree: "Software Engineering Program",
    duration: "Aug 2021 – Aug 2022",
    logo: "/images/alx.png",
    description:
      "12-month immersive software engineering program in collaboration with Holberton School. Focused on full-stack development and problem-solving.",
    link: "/about/education/alx",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#121726] text-white">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10 md:py-20">

        {/* ================= ABOUT ME ================= */}

        <section className="text-center">

          {/* Section label */}
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-0.5 w-10 bg-white" />
            <span className="h-0.5 w-5 bg-white" />
            <span className="h-2 w-2 rounded-full bg-white" />

            <span className="text-sm uppercase tracking-widest text-green-400">
              About Me
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-md font-bold tracking-tight md:text-xl">
            Building software with purpose and precision.
          </h1>

          {/* Introduction */}
          <p className="mx-auto mt-3 max-w-5xl leading-relaxed text-gray-400 md:text-md md:leading-8">
            I'm a Seattle-based Frontend Developer specializing in
            React, Next.js, and TypeScript, passionate about building
            scalable, accessible, and high-performance web apps.
            I focus on writing clean, maintainable code, delivering
            projects on time, and continuously expanding my technical
            skills.
          </p>

        </section>

        {/* ================= EDUCATION ================= */}

        <section className="border-t border-white/10 md:mt-8">

          {/* Section heading */}
          {/* <div className="mb-10 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-green-400">
              Education
            </span>

            <h2 className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">
              From theory to real-world solutions.
            </h2>
          </div> */}

          {/* Education entries */}
          <div className="divide-y divide-white/10">

            {education.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-8"
              >

                {/* Date */}
                <div className="text-sm font-medium text-gray-400 lg:pt-3">
                  {item.duration}
                </div>

                {/* Institution content */}
                <div className="min-w-0">

                  <div className="flex items-start gap-4">

                    {/* Institution logo */}
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white md:h-14 md:w-14">
                      <Image
                        src={item.logo}
                        alt={`${item.institution} logo`}
                        fill
                        sizes="56px"
                        className="object-contain p-2"
                      />
                    </div>

                    {/* Institution name and degree */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold leading-snug text-white md:text-lg">
                        {item.institution}
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-gray-400 md:text-base">
                        {item.degree}
                      </p>
                    </div>

                  </div>

                  {/* Description */}
                  <p className="mt-5 text-base leading-relaxed text-gray-300 md:leading-7">
                    {item.description}
                  </p>

                  {/* Coursework link */}
                  <Link
                    href={item.link}
                    className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-green-400 transition-colors hover:text-green-300"
                  >
                    Coursework &amp; Projects

                    <svg
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>

                  </Link>

                </div>

              </article>
            ))}

          </div>

        </section>

        {/* Add your professional experience section here */}

      </div>
    </main>
  );
}
