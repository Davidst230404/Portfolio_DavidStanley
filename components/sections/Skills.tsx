"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { Terminal } from "lucide-react";

/* ─── Skill Data with Devicon logos & proficiency ─── */
const skillCategories = [
    {
        title: "Languages",
        skills: [
            { name: "JavaScript", level: 90, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
            { name: "TypeScript", level: 85, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
            { name: "PHP", level: 88, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
            { name: "HTML5", level: 95, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
            { name: "CSS3", level: 92, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
            { name: "C", level: 70, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
            { name: "C++", level: 65, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
        ]
    },
    {
        title: "Frameworks & Libraries",
        skills: [
            { name: "React", level: 90, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
            { name: "Next.js", level: 88, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", invert: true },
            { name: "Laravel", level: 85, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
            { name: "Tailwind CSS", level: 92, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
            { name: "Bootstrap", level: 90, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
            { name: "Framer Motion", level: 80, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg" },
            { name: "Node.js", level: 82, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
        ]
    },
    {
        title: "Tools & Platforms",
        skills: [
            { name: "Git", level: 88, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
            { name: "GitHub", level: 90, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", invert: true },
            { name: "Figma", level: 85, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
            { name: "Postman", level: 82, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
            { name: "VS Code", level: 95, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
        ]
    },
    {
        title: "Databases",
        skills: [
            { name: "MySQL", level: 88, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
            { name: "PostgreSQL", level: 75, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
        ]
    },
];

/* ─── Circular Progress Ring ─── */
const CircularProgress = ({ value, label }: { value: number; label: string }) => {
    const r = 35;
    const c = 2 * Math.PI * r;
    const off = c - (value / 100) * c;
    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r={r} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                    <motion.circle
                        cx="50" cy="50" r={r} fill="transparent" stroke="rgba(255,255,255,0.8)" strokeWidth="6" strokeLinecap="round"
                        strokeDasharray={c}
                        initial={{ strokeDashoffset: c }}
                        whileInView={{ strokeDashoffset: off }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    />
                </svg>
                <span className="text-white/80 font-mono text-sm">{value}%</span>
            </div>
            <span className="text-xs text-white/50 uppercase tracking-widest">{label}</span>
        </div>
    );
};

/* ─── Skill Card (individual) ─── */
const SkillCard = ({ skill, delay }: { skill: { name: string; level: number; logo: string; invert?: boolean }; delay: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ y: -6, scale: 1.02 }}
        className="group relative p-5 bg-white/[0.02] border border-white/8 rounded-2xl hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 overflow-hidden"
    >
        {/* Top glow line */}
        <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-white/40 to-transparent group-hover:w-full transition-all duration-700" />

        <div className="flex items-center gap-4 mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={skill.logo}
                alt={skill.name}
                className={`w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300 ${skill.invert ? "invert" : ""}`}
            />
            <div className="flex-1 min-w-0">
                <h5 className="text-sm font-semibold text-white/90 truncate">{skill.name}</h5>
                <p className="text-[10px] font-mono text-white/30 mt-0.5">{skill.level >= 90 ? "Expert" : skill.level >= 80 ? "Advanced" : skill.level >= 70 ? "Intermediate" : "Learning"}</p>
            </div>
            <span className="text-xs font-mono text-white/50 tabular-nums">{skill.level}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
                className="h-full rounded-full bg-gradient-to-r from-white/60 to-white/20"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut", delay: delay + 0.3 }}
            />
        </div>
    </motion.div>
);

/* ─── Main Skills Component ─── */
export default function Skills() {
    const [activeTab, setActiveTab] = useState(0);

    // Terminal
    const [terminalInput, setTerminalInput] = useState("");
    const [terminalHistory, setTerminalHistory] = useState<{ type: "input" | "output"; text: string }[]>([
        { type: "output", text: "Portfolio OS v1.0.0" },
        { type: "output", text: "Type 'help' to see available commands." }
    ]);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleTerminalSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!terminalInput.trim()) return;
        const newHistory = [...terminalHistory, { type: "input" as const, text: terminalInput }];
        const cmd = terminalInput.trim().toLowerCase();
        setTimeout(() => {
            let response = "Command not found. Type 'help'.";
            if (cmd === "help") {
                response = "Available commands: skills, clear, whoami, stats";
            } else if (cmd === "skills") {
                response = "[OK] Languages: JS, TS, PHP, C, C++ | Frameworks: React, Next.js, Laravel, Node.js | Proficiency: Expert";
            } else if (cmd === "clear") {
                setTerminalHistory([]); setTerminalInput(""); return;
            } else if (cmd === "whoami") {
                response = "David Stanley - Senior Fullstack Engineer & Designer";
            } else if (cmd === "stats") {
                response = `[STATS] ${skillCategories.reduce((a, c) => a + c.skills.length, 0)} skills | ${skillCategories.length} categories | avg proficiency: ${Math.round(skillCategories.flatMap(c => c.skills).reduce((a, s) => a + s.level, 0) / skillCategories.flatMap(c => c.skills).length)}%`;
            }
            setTerminalHistory(prev => [...prev, { type: "output", text: response }]);
        }, 300);
        setTerminalHistory(newHistory);
        setTerminalInput("");
    };

    const totalSkills = skillCategories.reduce((a, c) => a + c.skills.length, 0);
    const avgLevel = Math.round(skillCategories.flatMap(c => c.skills).reduce((a, s) => a + s.level, 0) / totalSkills);

    return (
        <section className="relative w-full py-32 px-6 md:px-20 overflow-hidden bg-transparent text-white">
            <div className="max-w-7xl mx-auto z-10 relative">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-24"
                >
                    <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-3">The Arsenal</h2>
                    <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">
                        Tools I use to <span className="text-white/40">build ideas.</span>
                    </h3>

                    {/* Quick Stats Row */}
                    <div className="flex flex-wrap gap-8 mt-8">
                        {[
                            { label: "Total Skills", value: totalSkills.toString() },
                            { label: "Categories", value: skillCategories.length.toString() },
                            { label: "Avg. Proficiency", value: `${avgLevel}%` },
                            { label: "Years Coding", value: "4+" },
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * i }}
                                className="flex flex-col"
                            >
                                <span className="text-3xl md:text-4xl font-bold tracking-tight">{stat.value}</span>
                                <span className="text-xs font-mono text-white/30 tracking-widest uppercase mt-1">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 auto-rows-[minmax(250px,auto)]">

                    {/* Core Competencies Ring */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5 }}
                        className="md:col-span-2 bg-white/[0.02] border border-white/5 rounded-3xl p-8 lg:p-10 relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <h4 className="text-lg text-white/60 font-medium mb-10 flex items-center gap-2 relative z-10">
                            <div className="w-1.5 h-1.5 rounded-full bg-white/40" /> Core Competencies
                        </h4>
                        <div className="flex flex-wrap items-center justify-around gap-8 relative z-10">
                            <CircularProgress value={95} label="Frontend" />
                            <CircularProgress value={88} label="Backend" />
                            <CircularProgress value={85} label="Design" />
                            <CircularProgress value={90} label="Database" />
                        </div>
                    </motion.div>

                    {/* Category Tab Selector */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 lg:p-8 flex flex-col justify-center relative overflow-hidden"
                    >
                        <h4 className="text-sm text-white/40 font-mono tracking-widest uppercase mb-6">Categories</h4>
                        <div className="flex flex-col gap-2">
                            {skillCategories.map((cat, i) => (
                                <button
                                    key={cat.title}
                                    onClick={() => setActiveTab(i)}
                                    className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-between ${activeTab === i
                                        ? "bg-white/10 text-white border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                                        : "text-white/40 hover:text-white/70 hover:bg-white/[0.03] border border-transparent"
                                        }`}
                                >
                                    {cat.title}
                                    <span className="text-xs font-mono text-white/30">{cat.skills.length}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Active Category Skill Cards */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h4 className="text-lg font-semibold tracking-tight">{skillCategories[activeTab].title}</h4>
                        <span className="text-xs font-mono text-white/30 tracking-widest">{skillCategories[activeTab].skills.length} SKILLS</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {skillCategories[activeTab].skills.map((skill, idx) => (
                            <SkillCard key={skill.name} skill={skill} delay={idx * 0.05} />
                        ))}
                    </div>
                </motion.div>

                {/* Full Ecosystem — Two Cards, Logo Only */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {(() => {
                        const allSkills = skillCategories.flatMap(c => c.skills);
                        const half = Math.ceil(allSkills.length / 2);
                        const leftSkills = allSkills.slice(0, half);
                        const rightSkills = allSkills.slice(half);
                        return [leftSkills, rightSkills].map((group, gi) => (
                            <motion.div
                                key={gi}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: gi * 0.15 }}
                                className="border border-white/5 rounded-3xl p-8 bg-white/[0.02] relative overflow-hidden"
                            >
                                <h4 className="text-[10px] font-mono text-white/25 tracking-widest uppercase mb-6">
                                    {gi === 0 ? "Languages & Frameworks" : "Tools & Databases"}
                                </h4>
                                <div className="flex flex-wrap gap-5 justify-center items-center">
                                    {group.map((skill, i) => (
                                        <motion.div
                                            key={skill.name}
                                            initial={{ opacity: 0, scale: 0.6 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.04 }}
                                            whileHover={{ scale: 1.3, y: -4 }}
                                            className="group relative cursor-default"
                                            title={skill.name}
                                        >
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={skill.logo}
                                                alt={skill.name}
                                                className={`w-11 h-11 object-contain transition-transform duration-300 ${(skill as { invert?: boolean }).invert ? "invert" : ""}`}
                                            />
                                            {/* Tooltip on hover */}
                                            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/0 group-hover:text-white/50 transition-colors whitespace-nowrap pointer-events-none">
                                                {skill.name}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ));
                    })()}
                </div>

                {/* Interactive Terminal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-8 bg-[#050505] border border-white/10 rounded-3xl p-6 lg:p-8 relative font-mono text-sm leading-relaxed overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] focus-within:border-white/20 transition-colors"
                    onClick={() => inputRef.current?.focus()}
                >
                    {/* Window header */}
                    <div className="flex items-center gap-2 border-b border-white/10 pb-4 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                        <span className="ml-4 text-xs text-white/30 flex items-center gap-2"><Terminal size={14} /> davidstanley ~ bash</span>
                    </div>

                    <div className="h-48 overflow-y-auto flex flex-col gap-2 scrollbar-none">
                        {terminalHistory.map((item, idx) => (
                            <div key={idx} className={`${item.type === "input" ? "text-white/60" : "text-green-400"} flex gap-2`}>
                                {item.type === "input" && <span className="text-blue-400">➜</span>} {item.text}
                            </div>
                        ))}

                        <form onSubmit={handleTerminalSubmit} className="flex gap-2 text-white/90 mt-2">
                            <span className="text-blue-400">➜</span>
                            <span className="text-white/40">~</span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={terminalInput}
                                onChange={(e) => setTerminalInput(e.target.value)}
                                className="bg-transparent border-none outline-none flex-1 font-mono text-white/90"
                                spellCheck={false}
                                autoComplete="off"
                                autoFocus
                            />
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
