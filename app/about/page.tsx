import Image from "next/image";
import { profile } from "../_portfolio/profile";
import { SocialIcon, socials } from "@/components/utils";

export const metadata = {
  title: "About Me | Nazrawi Munea",
  description:
    "From a robotic arm in Addis Ababa to building TemariShare and frontend applications in Seattle.",
};

export default function AboutPage() {
  return (
    <main
      id="content"
      className="flex-1 bg-[#0f172a] text-slate-100 min-h-screen"
    >
      <div className="mx-auto w-[88%] max-w-280 sm:w-[86%] lg:w-[81%]">
        <section
          aria-labelledby="about-heading"
          className="grid grid-cols-1 items-center justify-center gap-x-[5%] gap-y-7 pt-5 sm:pt-12 lg:flex lg:gap-y-5 lg:pt-6 lg:pb-5"
        >
          <div className="lg:w-2/3">
            {/* Section label */}
            <div className="flex items-center gap-3 mb-8">
              <span className="h-0.5 w-10 bg-white" />
              <span className="h-0.5 w-5 bg-white" />
              <span className="h-2 w-2 rounded-full bg-white" />

              <span className="text-sm uppercase tracking-widest text-green-400">
                About Me
              </span>
            </div>
            {/* profile image */}
            <div className="flex gap-5 items-center mb-7">
              <Image
                src="/assets/profile-21.jpg"
                width={70}
                height={70}
                alt="Nazrawi Munea"
                className="object-cover aspect-square rounded-full ring-2 ring-green-400 ring-offset-4 ring-offset-[#0f172a]"
              />
              <div className="flex flex-col gap-1">
                <h1
                  id="contact-heading"
                  className="text-3xl font-bold text-slate-100"
                >
                  NAZRAWI MUNEA<span className="text-green-400">.</span>
                </h1>
                <span className="text-sm uppercase tracking-widest text-green-400">
                  Frontend Developer
                </span>
              </div>
            </div>

            {/* About me details */}
            <div className="max-w-[62ch]">
              <div className="space-y-4 text-[1.0625rem] leading-[1.7] text-slate-300 sm:text-md">
                <p>
                  I&apos;m a Seattle-based Frontend Developer specializing in React,
                  Next.js, and TypeScript, passionate about building scalable,
                  accessible, and high-performance web applications.
                </p>
                <p>
                  Finding project materials was a challenge I shared with my
                  classmates. That’s why I co‑built{" "}
                  <a
                    href={profile.temariShare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#67dc8b] hover:underline hover:underline-offset-4"
                  >
                    TemariShare
                  </a>
                  , where Ethiopian university students share their work. Today,
                  it has{" "}
                  <strong className="font-semibold text-white">
                    {profile.monthlyUsers} monthly users
                  </strong>
                  .
                </p>
                <p>
                  Off the clock, I’m usually playing soccer or catching a movie.
                </p>
              </div>

              <hr className="my-5 border-t border-gray-800" />

              <div className="flex justify-between">
                <a
                  href="/contact"
                  className="button px-3 py-1 border border-green-400 text-green-400 rounded-md hover:bg-green-400 hover:text-black transition cursor-pointer"
                >
                  Get in touch
                </a>
                {/* add items */}
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <Image
              height={350}
              width={350}
              src={"/assets/profile-portrait-21.png"}
              alt={"profile portrait"}
              className="mix-blend-screen mt-5"
            />

            <div className="flex gap-6 justify-center mt-10 pt-10">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
