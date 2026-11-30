import Link from "next/link";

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
        <div className="hidden md:flex space-x-10">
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

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button className="text-green-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}
