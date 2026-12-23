import { SocialIcon, socials } from "@/components/utils";

export default function Footer() {
    return (
        <footer className="justify-items-center bg-linear-to-r bg-[#0f172a] text-slate-100">
            <h2 className="py-5 text-4xl font-extrabold text-green-400">
                Nazrawi
            </h2>

            {/* Bottom Divider */}
            <div className="flex gap-10 max-w-5xl items-center border-t border-white/10 py-5 text-gray-500">
                <div>© {new Date().getFullYear()} Nazrawi. All rights reserved.</div>

                <div className="flex gap-6 justify-center">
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
        </footer>
    );
}
