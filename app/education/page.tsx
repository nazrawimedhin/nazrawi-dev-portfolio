import Image from "next/image";
import Link from "next/link";

const education = [
  {
    id: 1,
    institution: "Addis Ababa Science and Technology University (AASTU)",
    degree: "Bachelor of Engineering — Electrical and Computer Engineering",
    duration: "Sep 2019 – Jun 2024",
    logo: "/assets/aastu-logo-white.png",
    description:
      "Focused on programming, AI and control systems. Built a 2-DOF robotic arm and mentored GDSC developers.",
    link: "https://github.com/nazrawimedhin/AASTU-Electrical_and_Computer_Engineering",
  },
  {
    id: 2,
    institution: "African Leadership Experience (ALX)",
    degree: "Software Engineering Program",
    duration: "Aug 2021 – Aug 2022",
    logo: "/assets/alx-logo-white.jpg",
    description:
      "12-month immersive software engineering program. Focused on full-stack development and problem-solving.",
    link: "https://github.com/nazrawimedhin/alx-frontend-javascript",
  },
  {
    id: 3,
    institution: "University of the People (UOP)",
    degree: "Bachelor of Science - Computer Science",
    duration: "Aug 2025 – Current",
    logo: "/assets/uop-logo-white.png",
    description:
      "Currently pursuing a Computer Science degree, with a focus on computer programming and data structures.",
    link: "https://github.com/nazrawimedhin/UOP-Computer_Science",
  },
];

export default function Education() {
  return (
    <main className="min-h-screen bg-[#0f172a] text-white">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        {/* ================= EDUCATION ================= */}

        <section className="pt-10 justify-items-center">
          {/* Section label */}
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-0.5 w-10 bg-white" />
            <span className="h-0.5 w-5 bg-white" />
            <span className="h-2 w-2 rounded-full bg-white" />

            <span className="text-sm uppercase tracking-widest text-green-400">
              Education
            </span>
          </div>

          <h2 className="text-slate-300 leading-relaxed flex text-md text-center mb-3">
            My academic journey combines computer engineering with hands-on
            software development, building a strong foundation in programming,
            computational thinking, and problem-solving.
          </h2>

          {/* Education entries */}
          <div className="divide-y divide-white/10 max-w-5xl">
            {education.map((item) => (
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
                        alt={`${item.institution} logo`}
                        fill
                        className="object-contain p-1"
                      />
                    </div>

                    {/* Institution name and degree */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-md font-semibold leading-snug text-slate-100 md:text-md">
                        {item.institution}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-300 md:text-sm">
                        {item.degree}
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

      </div>
    </main>
  );
}
