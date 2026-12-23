import Image from "next/image";
import { ContactForm, EmailAddress, SeattleTime } from "./ContactTools";

export const metadata = {
  title: "Contact | Nazrawi Munea",
  description:
    "Get in touch with Nazrawi Munea, a Seattle-based frontend developer.",
};

export default function Contact() {
  return (
    <main
      id="content"
      className="flex flex-1 items-center bg-[#0f172a] text-slate-50"
    >
      <section
        aria-labelledby="contact-heading"
        className="mx-auto w-[88%] max-w-280 sm:w-[86%] lg:w-[81%] grid gap-10 pt-9 pb-14 md:py-16 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:items-center lg:gap-[7%] lg:pt-10 lg:pb-16 xl:gap-[9%]"
      >
        <div className="min-w-0">
          {/* Section label */}
          <div className="flex items-center gap-3 mb-3">
            <span className="h-0.5 w-10 bg-white" />
            <span className="h-0.5 w-5 bg-white" />
            <span className="h-2 w-2 rounded-full bg-white" />

            <span className="text-sm uppercase tracking-widest text-green-400">
              Contact
            </span>
          </div>

          <h1
            id="contact-heading"
            className="text-[clamp(2.4rem,4.2vw,2rem)] leading-[1.1] font-bold tracking-[-.04em]"
          >
            Let’s connect<span className="text-green-400">.</span>
          </h1>
          <p className="mt-5 max-w-[44ch] text-[1.0625rem] leading-[1.7] text-slate-300 sm:text-md">
            I’m open to frontend roles in Seattle and remote opportunities. Have
            a project in mind or a question about my work? I’d love to hear from
            you.
          </p>
          <div className="mt-3">
            <EmailAddress />
          </div>
          <div className="mt-6 max-w-lg sm:mt-8">
            <Image
              src="/assets/seattle-portrait-green.png"
              width={2172}
              height={724}
              alt=""
              priority
              unoptimized
              className="mb-3 h-auto w-full mix-blend-screen"
            />
            <SeattleTime />
          </div>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}
