import Image from "next/image";
import Link from "next/link";

const experience = [
  {
    id: 1,
    company: "Ethio Robotics",
    role: "Website Developer and Robotics Instructor",
    duration: "Jun 2024 – Aug 2026",
    logo: "/assets/ethio-robo-logo-blue.jpg",
    description:
      "Developed and maintained web applications and delivered robotics workshops.",
    link: "https://www.linkedin.com/in/nazrawimunea/details/experience/",
  },
  {
    id: 2,
    company: "Perago Systems",
    role: "Software Engineer",
    duration: "May 2023 – Oct 2023",
    logo: "/assets/perago-logo-green.jpg",
    description:
      "Integrated RESTful API's, optimized website performance by minimizing load times and resource usage.",
    link: "https://www.linkedin.com/in/nazrawimunea/details/experience/",
  },
  {
    id: 3,
    company: "Google Developers Students Club (GDSC - AASTU)",
    role: "Front-End Development Mentor",
    duration: "Oct 2022 – Jun 2023",
    logo: "/assets/gdsc-logo-white.jpg",
    description:
      "Mentored junior developers on Front-End Development, focusing on code structure and problem-solving techniques.",
    link: "https://www.linkedin.com/in/nazrawimunea/details/experience/",
  },
];

export default function Experience() {
  return (
    <main className="min-h-screen bg-[#0f172a] text-white">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        {/* ================= EXPERIENCE ================= */}

        <section className="pt-10 justify-items-center">
          {/* Section label */}
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-0.5 w-10 bg-white" />
            <span className="h-0.5 w-5 bg-white" />
            <span className="h-2 w-2 rounded-full bg-white" />

            <span className="text-sm uppercase tracking-widest text-green-400">
              Experience
            </span>
          </div>

          <h2 className="text-slate-300 leading-relaxed flex text-md text-center mb-3">
            My professional journey combines technical expertise with hands-on
            experience, building a strong foundation in software development,
            project management, and problem-solving.
          </h2>

          {/* experience entries */}
          <div className="divide-y divide-white/10 max-w-5xl">
            {experience.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-5 py-5 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-4"
              >
                {/* Date */}
                <div className="text-sm font-medium text-slate-400 mt-3">
                  {item.duration}
                </div>

                {/* Institution content */}
                <div className="min-w-0">
                  <div className="flex items-center gap-4">
                    {/* Institution logo */}
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-white md:h-10 md:w-10">
                      <Image
                        src={item.logo}
                        alt={`${item.company} logo`}
                        fill
                        className="object-contain p-1 rounded-lg"
                      />
                    </div>

                    {/* Company name and role */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-md font-semibold leading-snug text-slate-100 md:text-md">
                        {item.company}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-300 md:text-sm">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-2 text-md leading-relaxed text-slate-300 md:leading-6">
                    {item.description}
                  </p>

                  {/* Coursework link */}
                  <Link
                    href={item.link}
                    className="group mt-1 inline-flex items-center gap-2 text-sm font-medium text-green-400 transition-colors hover:text-green-300"
                  >
                    Responsibilities &amp; Achievements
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
      </div>
    </main>
  );
}
