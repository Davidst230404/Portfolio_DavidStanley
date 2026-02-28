"use client";

import { motion } from "framer-motion";

export default function Experience() {
    const experiences = [
        {
            id: 1,
            role: "Senior Fullstack Developer",
            company: "Tech Solutions Inc.",
            date: "2024 — Present",
            description: "Leading the development of scalable web applications using React, Next.js, and Node.js. Architected the migration of monolithic systems to microservices, improving deployment speed by 40%.",
        },
        {
            id: 2,
            role: "Frontend Engineer",
            company: "Creative Digital Agency",
            date: "2023 — 2024",
            description: "Built high-performance marketing sites and interactive portals for global brands. Leveraged GSAP and Framer Motion to craft award-winning scroll animations.",
        },
        {
            id: 3,
            role: "Junior Web Developer",
            company: "StartUp Co.",
            date: "2022 — 2023",
            description: "Assisted in the development of a SaaS dashboard using Vue.js and Laravel. Wrote automated tests increasing coverage to 85%.",
        },
    ];

    return (
        <section className="relative w-full py-32 px-6 md:px-20 min-h-screen flex items-center bg-transparent text-white overflow-hidden">
            <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-white/[0.015] rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-4xl mx-auto w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-20 border-b border-white/10 pb-8"
                >
                    <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-3">Career</h2>
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tighter">Experience.</h3>
                </motion.div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-[220px] top-2 bottom-2 w-[1px] bg-white/10 hidden md:block" />

                    <div className="flex flex-col gap-16 md:gap-24">
                        {experiences.map((exp, idx) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: idx * 0.15 }}
                                className="relative flex flex-col md:flex-row gap-8 md:gap-16 items-start group"
                            >
                                {/* Date Area */}
                                <div className="md:w-[200px] shrink-0 text-white/40 font-mono text-sm mt-1">
                                    {exp.date}
                                </div>

                                {/* Timeline Dot (Desktop) */}
                                <div className="hidden md:block absolute left-[216px] top-2 w-2 h-2 rounded-full bg-white/20 group-hover:bg-white group-hover:shadow-[0_0_15px_rgba(255,255,255,0.8)] transition-all duration-300" />

                                {/* Content Area */}
                                <div className="flex-1">
                                    <h4 className="text-2xl font-semibold mb-2 group-hover:text-white/90 transition-colors">{exp.role}</h4>
                                    <p className="text-white/60 text-lg mb-6">{exp.company}</p>
                                    <p className="text-white/40 leading-relaxed text-sm md:text-base">{exp.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
