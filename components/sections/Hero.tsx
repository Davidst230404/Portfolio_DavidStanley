"use client";

import { motion, Variants } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    const name = "DAVID STANLEY";

    const sentenceVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.2,
            },
        },
    };

    const letterVariants: Variants = {
        hidden: { y: 100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", damping: 15, stiffness: 200 },
        },
        hover: {
            y: -10,
            scale: 1.1,
            color: "#ffffff",
            textShadow: "0px 0px 10px rgba(255,255,255,0.6)",
            transition: { type: "spring", damping: 10, stiffness: 300 }
        }
    };

    return (
        <section className="relative h-screen w-full flex flex-col justify-center px-6 md:px-20 overflow-hidden bg-transparent">
            {/* Background is now globally applied via layout.tsx */}

            <div className="z-10 mt-20 max-w-5xl">

                {/* Availability Status Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md mb-8 cursor-pointer hover:bg-white/[0.08] hover:border-white/20 transition-all group"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-xs font-mono text-white/70 group-hover:text-white transition-colors">Available for new opportunities</span>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-white/60 mb-6 font-medium tracking-widest uppercase text-sm"
                >
                    Senior Fullstack Developer
                </motion.p>

                <motion.h1
                    variants={sentenceVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-[calc(3rem-2px)] sm:text-[calc(4.5rem-2px)] md:text-[calc(9rem-2px)] font-bold leading-[0.85] tracking-tighter"
                >
                    {name.split("").map((char, index) => (
                        <motion.span
                            key={index}
                            variants={letterVariants}
                            whileHover="hover"
                            className={`inline-block cursor-default ${char !== " " ? "hover:z-10 relative" : ""}`}
                        >
                            {char === " " ? "\u00A0" : char}
                        </motion.span>
                    ))}
                    <br />
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="mt-12 md:max-w-2xl text-lg md:text-2xl text-white/50 leading-relaxed font-light"
                >
                    I craft digital experiences that are{" "}
                    <span className="text-white font-normal">interactive, modern,</span>{" "}
                    and feel like a premium application. Not just static websites.
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="mt-16 flex items-center gap-6"
                >
                    <Link
                        href="/projects"
                        className="flex items-center gap-2 border border-white/20 px-8 py-4 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-all duration-300"
                    >
                        Explore Work <ArrowDownRight className="w-4 h-4" />
                    </Link>
                    <Link
                        href="/contact"
                        className="text-sm font-medium text-white/60 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] auto:transition-all after:duration-300 after:bg-white hover:after:w-full"
                    >
                        Let&apos;s Talk
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

