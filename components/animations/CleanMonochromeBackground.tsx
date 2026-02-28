"use client";

import { motion } from "framer-motion";

export default function CleanMonochromeBackground() {
    return (
        <div className="fixed inset-0 w-screen h-screen overflow-hidden pointer-events-none z-0 bg-black">

            {/* Soft Ambient Gradient Mesh */}
            <motion.div
                className="absolute right-[-10%] top-[-10%] w-[60vw] h-[60vw] rounded-full blur-[120px] bg-white/[0.03]"
                animate={{
                    x: [-20, 20, -20],
                    y: [-20, 20, -20],
                    scale: [1, 1.05, 1]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute left-[-10%] bottom-[-10%] w-[70vw] h-[70vw] rounded-full blur-[150px] bg-[#1a1a1a]/50"
                animate={{
                    x: [20, -20, 20],
                    y: [20, -20, 20],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Structural Bold Geometric Lines */}
            {/* Slow Moving Horizontal Line */}
            <motion.div
                className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
                initial={{ top: "15%" }}
                animate={{ top: ["15%", "85%", "15%"] }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            />

            {/* Slow Moving Vertical Line */}
            <motion.div
                className="absolute h-full w-[2px] bg-gradient-to-b from-transparent via-white/[0.05] to-transparent"
                initial={{ left: "75%" }}
                animate={{ left: ["75%", "25%", "75%"] }}
                transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            />

            {/* Thick Solid Diagonal Accents */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute w-[150%] h-[4px] bg-white/[0.03] origin-center"
                    style={{ rotate: "35deg", left: "-25%", top: "10%" }}
                    animate={{ y: [-100, 150, -100] }}
                    transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute w-[180%] h-[6px] bg-[#111111] opacity-60 origin-center"
                    style={{ rotate: "-45deg", left: "-40%", top: "70%" }}
                    animate={{ x: [-50, 50, -50], y: [-50, 50, -50] }}
                    transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            {/* High-End Minimalist Corner Brackets (HUD Tech Vibe) */}
            <div className="absolute top-[8%] left-[5%] w-12 h-12 border-t-[3px] border-l-[3px] border-white/10 opacity-70"></div>
            <div className="absolute bottom-[8%] right-[5%] w-12 h-12 border-b-[3px] border-r-[3px] border-white/10 opacity-70"></div>

            {/* Center Subtle Grid */}
            <div
                className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
                    backgroundSize: "80px 80px",
                    maskImage: "radial-gradient(ellipse at center, black 10%, transparent 60%)",
                    WebkitMaskImage: "radial-gradient(ellipse at center, black 10%, transparent 60%)"
                }}
            />

            {/* Frame Vignette to focus the center strictly */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#030303_110%)] pointer-events-none" />
        </div>
    );
}
