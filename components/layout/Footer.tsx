import Link from "next/link";
import { Code2 } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-[#030303] text-white py-12 px-6 md:px-20 border-t border-white/5 relative overflow-hidden">
            {/* Background subtle noise/gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.02)_0%,transparent_60%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                {/* Brand Logo */}
                <div className="flex items-center gap-2 group cursor-pointer">
                    <Code2 className="w-6 h-6 text-white/50 group-hover:text-white transition-colors duration-300" />
                    <span className="font-bold text-lg tracking-tighter text-white/80 group-hover:text-white transition-colors duration-300">DS.</span>
                </div>

                {/* Copyright Text */}
                <p className="text-white/40 text-xs font-mono text-center md:text-left">
                    &copy; {currentYear} David Stanley. All rights reserved.
                </p>

                {/* Quick Links */}
                <div className="flex gap-6 text-xs font-mono tracking-widest text-white/40">
                    <Link href="/about" className="hover:text-white transition-colors">ABOUT</Link>
                    <Link href="/projects" className="hover:text-white transition-colors">PROJECTS</Link>
                    <Link href="/skills" className="hover:text-white transition-colors">SKILLS</Link>
                    <Link href="/experience" className="hover:text-white transition-colors">EXPERIENCE</Link>
                    <Link href="/contact" className="hover:text-white transition-colors">CONTACT</Link>
                </div>
            </div>

            {/* Huge background text watermark */}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-20 md:-bottom-32 text-[10vw] font-black tracking-tighter text-white/[0.02] pointer-events-none whitespace-nowrap select-none">
                STANLEY
            </div>
        </footer>
    );
}
