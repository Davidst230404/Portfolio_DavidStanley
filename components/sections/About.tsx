"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Database, Layout, Laptop, Github, Linkedin, X } from "lucide-react";
import Image from "next/image";

export default function About() {
    const [lightboxCert, setLightboxCert] = useState<{ title: string; year: string; img: string | null } | null>(null);

    const certs = [
        { title: "BNSP Junior Web Dev", year: "2025 - 2028", img: null },
        { title: "BNSP Software Engineer", year: "2025 - 2028", img: null },
        { title: "BNSP Network Engineer", year: "2025 - 2028", img: null },
    ];

    const skills = [
        { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Tailwind CSS", "Responsive Design"], icon: Layout },
        { category: "Backend", items: ["PHP", "Laravel", "REST API", "MVC Arch", "Auth", "API Integration"], icon: Code2 },
        { category: "Database", items: ["MySQL", "DB Design", "Query Opt.", "CRUD", "Migrations", "Indexing"], icon: Database },
        { category: "Tools & UX", items: ["Git", "GitHub", "Postman", "UI/UX Design", "Figma", "Debugging", "Version Control"], icon: Laptop },
    ];

    return (
        <section id="about" className="relative w-full py-32 px-6 md:px-20 overflow-hidden bg-transparent text-white">
            {/* Background Subtle Moving Lines (Parallax/Slow Move) */}
            <motion.div
                className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute bottom-0 right-32 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent hidden md:block"
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 5 }}
            />

            {/* Center glowing gradient parallax effect */}
            <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-3">About Me</h2>
                        <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">
                            Full Stack <span className="text-white/40">Developer.</span>
                        </h3>
                    </div>
                    <div className="w-full md:w-[1px] h-[1px] md:h-20 bg-white/10" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

                    {/* Left Column: Image & Education */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-4 flex flex-col gap-8"
                    >
                        {/* Avatar / Profile Frame with soft glow and geometric corners */}
                        <div className="relative w-full sm:w-80 lg:w-full max-w-sm mx-auto group perspective-1000">
                            <motion.div
                                whileHover={{ scale: 0.98, rotateX: 2, rotateY: -2 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="w-full relative flex flex-col bg-gradient-to-tr from-[#0a0a0a] via-[#111] to-[#1a1a1a] rounded-2xl border-2 border-white/15 transition-all duration-500 overflow-hidden group-hover:shadow-[0_0_40px_rgba(255,255,255,0.06)] group-hover:border-white/30"
                            >
                                {/* Inner noise overlay */}
                                <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay z-10 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml;utf8,%3svg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.85\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }} />

                                {/* Profile Image (Original colors) */}
                                <div className="relative w-full aspect-square sm:aspect-auto sm:h-80 lg:h-96">
                                    <Image
                                        src="/Pasfoto.jpg"
                                        alt="David Stanley Profile"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 320px"
                                        className="object-cover object-top transition-all duration-500 group-hover:scale-105"
                                    />
                                </div>

                                {/* Bottom Social Navigation inside card */}
                                <div className="flex border-t border-white/10 relative z-20 bg-[#050505] shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
                                    <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-4 text-xs font-mono text-white/60 hover:text-white hover:bg-white/5 transition-colors border-r border-white/10">
                                        <Github className="w-4 h-4" /> GitHub
                                    </a>
                                    <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-4 text-xs font-mono text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                                        <Linkedin className="w-4 h-4" /> LinkedIn
                                    </a>
                                </div>

                                {/* Tech Bracket Corners */}
                                <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-white/20 transition-all duration-500 group-hover:w-10 group-hover:h-10 group-hover:border-white/50 pointer-events-none z-30" />
                                <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-white/20 transition-all duration-500 group-hover:w-10 group-hover:h-10 group-hover:border-white/50 pointer-events-none z-30" />
                            </motion.div>
                        </div>

                        {/* Education Box */}
                        <div className="border border-white/10 bg-white/[0.01] p-6 rounded-2xl relative overflow-hidden group hover:border-white/20 transition-colors duration-500">
                            {/* Animated underline on hover */}
                            <div className="absolute top-0 left-0 w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />

                            <h4 className="text-white/40 text-xs tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                                <span className="w-2 h-[1px] bg-white/40" /> Education
                            </h4>
                            <p className="text-xl font-medium tracking-tight mb-1 text-white/90">Universitas Mercu Buana Yogyakarta</p>
                            <p className="text-sm text-white/50 mb-6">Sarjana Teknik Informatika</p>

                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono text-white/40 transition-colors group-hover:border-white/20 group-hover:text-white/70">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white/60"></span>
                                </span>
                                2023 – 2027
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Bio & Skills Grid */}
                    <div className="lg:col-span-8 flex flex-col justify-start">

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-lg md:text-xl text-white/60 leading-relaxed font-light mb-12"
                        >
                            <p className="mb-6 hover:text-white/80 transition-colors duration-300">
                                Saya adalah Seorang Full Stack Web Developer dengan latar belakang Teknik Informatika yang memiliki keahlian dalam pengembangan aplikasi berbasis web, baik dari sisi frontend maupun backend. Berpengalaman menggunakan teknologi seperti HTML, CSS, JavaScript, PHP, dan Laravel untuk membangun sistem yang terstruktur, scalable, dan efisien.
                            </p>
                            <p className="hover:text-white/80 transition-colors duration-300">
                                <span className="text-white font-medium border-b border-white/20 pb-0.5"></span>Memiliki pemahaman yang baik dalam perancangan UI/UX, integrasi API, serta pengelolaan database. Berkomitmen untuk menghasilkan solusi digital yang modern, optimal, dan berorientasi pada kebutuhan pengguna.
                            </p>
                        </motion.div>

                        {/* Skills Grid Bento Box Style */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {skills.map((skillGroup, index) => {
                                const Icon = skillGroup.icon;
                                return (
                                    <motion.div
                                        key={skillGroup.category}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-50px" }}
                                        transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                                        whileHover={{ y: -5 }}
                                        className="group relative p-6 border border-white/10 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300 overflow-hidden"
                                    >
                                        {/* Hover Glow Background inside card */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

                                        {/* Top thin line accent */}
                                        <div className="absolute top-0 left-0 w-0 h-[1px] bg-white/30 group-hover:w-full transition-all duration-700 ease-out" />

                                        <div className="relative z-10">
                                            <div className="mb-6 flex items-center justify-between">
                                                <h4 className="text-sm font-semibold tracking-wide text-white/80">{skillGroup.category}</h4>
                                                <div className="p-2 border border-white/5 rounded-lg group-hover:border-white/20 group-hover:bg-white/5 transition-colors duration-300">
                                                    <Icon className="w-4 h-4 text-white/40 group-hover:text-white transition-colors duration-300" />
                                                </div>
                                            </div>

                                            <motion.div
                                                className="flex flex-wrap gap-2"
                                                initial="hidden"
                                                whileInView="visible"
                                                viewport={{ once: true }}
                                                variants={{
                                                    visible: { transition: { staggerChildren: 0.1 } }
                                                }}
                                            >
                                                {skillGroup.items.map((item) => (
                                                    <motion.span
                                                        key={item}
                                                        variants={{
                                                            hidden: { opacity: 0, scale: 0.8 },
                                                            visible: { opacity: 1, scale: 1 }
                                                        }}
                                                        whileHover={{ scale: 1.05, textShadow: "0px 0px 8px rgba(255,255,255,0.4)" }}
                                                        transition={{ duration: 0.2 }}
                                                        className="px-3 py-1 cursor-default text-xs font-mono text-white/50 border border-white/10 rounded-full hover:border-white/30 hover:text-white hover:bg-white/[0.02] hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-colors"
                                                    >
                                                        {item}
                                                    </motion.span>
                                                ))}
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Horizontal Licenses & Certifications under Skills */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="mt-16 w-full"
                        >
                            <h4 className="text-white/40 text-xs tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
                                <span className="w-4 h-[1px] bg-white/40" /> Licenses & Certifications
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                {certs.map((cert, idx) => (
                                    <div
                                        key={idx}
                                        className="relative w-full aspect-[1.414] rounded-xl overflow-hidden border border-white/10 group bg-[#111] cursor-pointer hover:border-white/25 transition-colors"
                                        onClick={() => setLightboxCert(cert)}
                                    >
                                        {/* Anti-screenshot Watermark overlay */}
                                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center opacity-[0.04] pointer-events-none select-none mix-blend-overlay">
                                            <span className="text-2xl font-black rotate-[-30deg] text-white whitespace-nowrap">DAVID STANLEY</span>
                                            <span className="text-2xl font-black rotate-[-30deg] text-white whitespace-nowrap">CONFIDENTIAL</span>
                                        </div>

                                        {/* Certificate Image Container */}
                                        <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-700 ease-out z-10 flex items-center justify-center bg-[#0a0a0a]">
                                            {cert.img ? (
                                                <Image
                                                    src={cert.img}
                                                    alt={cert.title}
                                                    fill
                                                    className="object-cover select-none pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity"
                                                />
                                            ) : (
                                                <div className="w-full h-full relative flex items-center justify-center bg-[conic-gradient(from_90deg_at_50%_50%,#000000_0%,#1a1a1a_50%,#000000_100%)]">
                                                    <div className="absolute w-[150%] h-[1px] bg-white/5 rotate-45" />
                                                    <div className="absolute w-[150%] h-[1px] bg-white/5 -rotate-45" />
                                                    <Code2 className="w-8 h-8 text-white/10" />
                                                </div>
                                            )}
                                        </div>

                                        {/* Hover "Click to view" indicator */}
                                        <div className="absolute top-3 right-3 z-30 px-2 py-1 rounded-md bg-white/10 backdrop-blur-md text-[10px] font-mono text-white/50 opacity-0 group-hover:opacity-100 transition-opacity">
                                            CLICK TO VIEW
                                        </div>

                                        {/* Information Footer */}
                                        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/95 via-black/70 to-transparent z-30">
                                            <h5 className="text-white/90 font-medium text-xs md:text-sm leading-tight mb-1 group-hover:text-white transition-colors">{cert.title}</h5>
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500/80 animate-pulse" />
                                                <p className="text-white/40 text-[9px] md:text-[10px] font-mono tracking-wider">{cert.year} &bull; BNSP CERTIFIED</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>

            {/* ===== Certificate Lightbox Modal ===== */}
            <AnimatePresence>
                {lightboxCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6"
                        onClick={() => setLightboxCert(null)}
                        onContextMenu={(e) => e.preventDefault()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setLightboxCert(null)}
                            className="absolute top-6 right-6 z-50 p-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/40 transition-all text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Title */}
                        <div className="absolute top-6 left-6 z-50">
                            <p className="text-xs font-mono tracking-[0.3em] text-white/40 uppercase">{lightboxCert.title}</p>
                            <p className="text-[10px] font-mono text-white/20 mt-1">{lightboxCert.year} &bull; BNSP CERTIFIED</p>
                        </div>

                        {/* Protected Certificate Image */}
                        <motion.div
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.85, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="relative w-full max-w-4xl aspect-[1.414] rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)]"
                            onClick={(e) => e.stopPropagation()}
                            onContextMenu={(e) => e.preventDefault()}
                            onDragStart={(e) => e.preventDefault()}
                        >
                            {/* Security Overlay – blocks drag/right-click on the image */}
                            <div
                                className="absolute inset-0 z-40"
                                onContextMenu={(e) => e.preventDefault()}
                                onDragStart={(e) => e.preventDefault()}
                                style={{ userSelect: "none" }}
                            />

                            {/* Anti-screenshot Watermark */}
                            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-8 opacity-[0.03] pointer-events-none select-none">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-4xl font-black rotate-[-30deg] text-white whitespace-nowrap">DAVID STANLEY &bull; CONFIDENTIAL</span>
                                ))}
                            </div>

                            {/* Certificate Content */}
                            <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0a0a0a]">
                                {lightboxCert.img ? (
                                    <Image
                                        src={lightboxCert.img}
                                        alt={lightboxCert.title}
                                        fill
                                        className="object-contain select-none pointer-events-none"
                                        style={{ userSelect: "none", pointerEvents: "none" }}
                                    />
                                ) : (
                                    <div className="w-full h-full relative flex flex-col items-center justify-center bg-[conic-gradient(from_90deg_at_50%_50%,#000000_0%,#1a1a1a_50%,#000000_100%)] gap-6">
                                        <div className="absolute w-[150%] h-[1px] bg-white/5 rotate-45" />
                                        <div className="absolute w-[150%] h-[1px] bg-white/5 -rotate-45" />
                                        <Code2 className="w-16 h-16 text-white/10" />
                                        <p className="text-white/20 font-mono text-sm">Certificate Image Placeholder</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>

                        {/* Footer instruction */}
                        <p className="absolute bottom-6 text-[10px] font-mono text-white/20 tracking-widest">PRESS ESC OR CLICK OUTSIDE TO CLOSE</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
