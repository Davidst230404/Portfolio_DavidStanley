"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";

export default function Projects() {
    const [filter, setFilter] = useState("All");

    const filters = ["All", "Frontend", "Fullstack", "UI/UX"];

    const projects = [
        {
            id: 1,
            title: "E-Commerce Dashboard",
            category: "Fullstack",
            description: "A comprehensive admin panel for e-commerce with real-time sales charts and inventory management.",
            techStack: ["Next.js", "TailwindCSS", "Prisma", "PostgreSQL"],
            githubUrl: "#",
            liveUrl: "#",
            // Placeholder aesthetic tech pattern background
            bgPattern: "radial-gradient(circle at 10% 20%, rgba(90, 92, 106, 0.1) 0%, transparent 40%), linear-gradient(135deg, rgba(20,20,20,1) 0%, rgba(5,5,5,1) 100%)",
        },
        {
            id: 2,
            title: "Fintech Landing Page",
            category: "Frontend",
            description: "High-conversion landing page for a Web3 fintech startup with complex GSAP scroll animations.",
            techStack: ["React", "TypeScript", "GSAP", "Framer Motion"],
            githubUrl: "#",
            liveUrl: "#",
            bgPattern: "radial-gradient(ellipse at 80% 80%, rgba(138, 43, 226, 0.08) 0%, transparent 50%), linear-gradient(100deg, rgba(15,15,15,1) 0%, rgba(0,0,0,1) 100%)",
        },
        {
            id: 3,
            title: "Task Management API",
            category: "Fullstack",
            description: "A scalable RESTful API built with robust authentication, role mapping, and query optimizations.",
            techStack: ["Laravel", "PHP", "MySQL", "Redis"],
            githubUrl: "#",
            liveUrl: "#",
            bgPattern: "radial-gradient(circle at 50% 10%, rgba(30, 144, 255, 0.08) 0%, transparent 35%), linear-gradient(to bottom, rgba(10,10,12,1) 0%, rgba(2,2,3,1) 100%)",
        },
        {
            id: 4,
            title: "SaaS Analytics UI Kit",
            category: "UI/UX",
            description: "A dark-mode first UI kit designed in Figma focusing on data density and accessibility.",
            techStack: ["Figma", "Prototyping", "Design System"],
            githubUrl: "#",
            liveUrl: "#",
            bgPattern: "radial-gradient(ellipse at 20% 80%, rgba(0, 255, 255, 0.05) 0%, transparent 40%), linear-gradient(160deg, rgba(8,8,8,1) 0%, rgba(1,1,1,1) 100%)",
        },
    ];

    const filteredProjects = projects.filter(
        (project) => filter === "All" || project.category === filter
    );

    return (
        <section id="projects" className="relative w-full py-32 px-6 md:px-20 overflow-hidden bg-transparent text-white">
            <div className="max-w-7xl mx-auto z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8"
                >
                    <div>
                        <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-3">Portfolio</h2>
                        <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
                            Featured <span className="text-white/30">Works.</span>
                        </h3>
                    </div>

                    {/* Filter Bar */}
                    <div className="flex flex-wrap gap-2">
                        {filters.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-5 py-2 rounded-full text-xs font-mono transition-all duration-300 ${filter === f
                                    ? "bg-white text-black font-semibold"
                                    : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
                                className="group relative rounded-3xl overflow-hidden border border-white/5 bg-[#0a0a0a] min-h-[400px] flex flex-col"
                            >
                                {/* Visual Cover Placeholder (Dynamic Gradient Base) */}
                                <div
                                    className="w-full h-48 relative overflow-hidden transition-transform duration-700 group-hover:scale-105"
                                    style={{ background: project.bgPattern }}
                                >
                                    <div className={`absolute inset-0 bg-[url('data:image/svg+xml;utf8,%3svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E')] opacity-[0.03] mix-blend-overlay`}></div>

                                    {/* Category Badge Floating on Cover */}
                                    <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono text-white/80 uppercase tracking-widest">
                                        {project.category}
                                    </div>
                                </div>

                                {/* Content Box */}
                                <div className="p-8 flex-1 flex flex-col justify-between bg-gradient-to-t from-[#020202] to-[#0a0a0a]">
                                    <div>
                                        <h4 className="text-2xl font-semibold mb-3 group-hover:text-white/80 transition-colors">{project.title}</h4>
                                        <p className="text-white/50 text-sm leading-relaxed mb-6">{project.description}</p>

                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {project.techStack.map((tech) => (
                                                <span key={tech} className="text-[10px] uppercase font-mono tracking-wider text-white/40 bg-white/[0.03] px-2 py-1 border border-white/5 rounded">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Actions Bottom Bar */}
                                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 text-sm font-medium"
                                        >
                                            <Github size={18} />
                                            <span>Source Code</span>
                                        </a>

                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02] text-white/50 group-hover:bg-white group-hover:text-black transition-all duration-300"
                                        >
                                            <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-300" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                        }
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
