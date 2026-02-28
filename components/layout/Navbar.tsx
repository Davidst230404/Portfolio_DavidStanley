"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Code2, ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: "ABOUT", href: "/about" },
        { name: "PROJECTS", href: "/projects" },
        { name: "SKILLS", href: "/skills" },
        { name: "EXPERIENCE", href: "/experience" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Prevent scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <header className={`fixed top-0 left-0 w-full z-[100] p-6 transition-all duration-500 ${scrolled ? "bg-black/80 backdrop-blur-2xl border-b border-white/10" : "bg-transparent"}`}>
            <div className="max-w-7xl mx-auto flex justify-between items-center relative">

                {/* Logo container, Left */}
                <Link href="/" className="flex items-center gap-2 group relative z-[101] w-32">
                    <Code2 className="w-8 h-8 group-hover:rotate-12 transition-transform duration-300 text-white" />
                    <span className="font-bold text-xl tracking-tighter text-white">DS.</span>
                </Link>

                {/* Nav container, absolute Center (Desktop) */}
                <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 text-[10px] font-mono tracking-widest z-0">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`relative transition-colors duration-300 py-1 ${isActive ? "text-white" : "text-white/40 hover:text-white"}`}
                            >
                                {link.name}
                                {isActive && (
                                    <motion.div
                                        layoutId="navUnderline"
                                        className="absolute -bottom-1 left-0 w-full h-[1px] bg-white"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Contact Action, Right (Desktop) */}
                <div className="hidden md:flex items-center justify-end w-32 relative z-[101]">
                    <Link href="/contact" className="flex items-center gap-2 text-[10px] font-mono tracking-widest border-b border-white/20 pb-1 text-white/50 hover:text-white hover:border-white transition-colors group/btn">
                        CONTACT <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] text-white/70 hover:text-white transition-colors relative z-[101] px-2 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
                >
                    {isOpen ? <X size={16} /> : <Menu size={16} />}
                    <span>{isOpen ? "CLOSE" : "MENU"}</span>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-[100] pt-32 px-10 md:hidden flex flex-col items-center"
                    >
                        <div className="flex flex-col items-center gap-12 w-full">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className={`text-4xl font-bold tracking-tighter ${pathname === link.href ? "text-white" : "text-white/30 hover:text-white"}`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 }}
                                className="w-full h-[1px] bg-white/10 my-4"
                            />
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <Link
                                    href="/contact"
                                    className="px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform"
                                >
                                    GET IN TOUCH
                                </Link>
                            </motion.div>
                        </div>

                        {/* Social Links at Bottom of Mobile Menu */}
                        <div className="mt-auto pb-20 flex gap-8 text-[10px] font-mono tracking-widest text-white/30">
                            <a href="#" className="hover:text-white transition-colors">GITHUB</a>
                            <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
                            <a href="#" className="hover:text-white transition-colors">X.COM</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
