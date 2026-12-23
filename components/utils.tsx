import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

  export const socials = [
    { icon: <FaLinkedinIn />, href: "https://linkedin.com/in/nazrawimunea" },
    { icon: <FaGithub />, href: "https://github.com/nazrawimedhin" },
    { icon: <FaXTwitter />, href: "https://x.com/@MedhinNazrawi" },
    { icon: <IoIosMail />, href: "mailto:nazrawimedhin1@gmail.com" },
  ];

/* Reusable Social Button */
export function SocialIcon({ icon: icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-9 h-9 border border-gray-400 rounded-full flex items-center justify-center text-gray-300 hover:bg-white hover:text-black transition cursor-pointer">
      {icon}
    </div>
  );
}
