"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
    id: number;
    x: number;
    size: number;
    duration: number;
    delay: number;
    type: "debris" | "energy";
    color?: string;
    shape?: string;
}

export default function AntiGravityBackground() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const newParticles: Particle[] = [];
        const energyColors = [
            "rgba(138, 43, 226, 0.8)", // Blue Violet
            "rgba(0, 255, 255, 0.8)",  // Cyan
            "rgba(148, 0, 211, 0.8)",  // Dark Violet
            "rgba(30, 144, 255, 0.8)", // Dodger Blue
            "rgba(255, 0, 255, 0.6)"   // Magenta
        ];

        const rockShapes = [
            "30% 70% 70% 30% / 30% 30% 70% 70%",
            "60% 40% 30% 70% / 60% 30% 70% 40%",
            "50% 50% 20% 80% / 25% 80% 20% 75%",
            "80% 20% 80% 20% / 20% 80% 20% 80%",
            "10% 90% 10% 90% / 90% 10% 90% 10%"
        ];

        // Generate Debris (Rocks/Puing)
        for (let i = 0; i < 25; i++) {
            newParticles.push({
                id: i,
                x: Math.random() * 100, // percentage string
                size: Math.random() * 50 + 15, // 15px to 65px
                duration: Math.random() * 40 + 40, // 40s to 80s (very slow and cinematic)
                delay: Math.random() * -80, // Negative delay so they are already on screen
                type: "debris",
                shape: rockShapes[Math.floor(Math.random() * rockShapes.length)]
            });
        }

        // Generate Energy particles (Kunang-kunang energi)
        for (let i = 25; i < 85; i++) {
            newParticles.push({
                id: i,
                x: Math.random() * 100,
                size: Math.random() * 4 + 2, // 2px to 6px
                duration: Math.random() * 20 + 20, // 20s to 40s
                delay: Math.random() * -40,
                type: "energy",
                color: energyColors[Math.floor(Math.random() * energyColors.length)]
            });
        }
        setParticles(newParticles);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* Dynamic Light Beams (Sinar Cahaya Dinamis) */}
            <motion.div
                className="absolute -top-1/4 -left-1/4 w-[80vw] h-[150vh] bg-blue-600/10 mix-blend-screen blur-[120px]"
                animate={{ opacity: [0.3, 0.6, 0.3], rotate: [-40, -35, -40], scale: [1, 1.1, 1] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-0 -right-1/4 w-[80vw] h-[150vh] bg-purple-700/10 mix-blend-screen blur-[150px]"
                animate={{ opacity: [0.2, 0.5, 0.2], rotate: [40, 45, 40], scale: [1, 1.2, 1] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Central Core Glow for Cinematic Atmosphere */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[150px] mix-blend-screen" />

            {particles.map((p) => {
                if (p.type === "debris") {
                    return (
                        <motion.div
                            key={p.id}
                            className="absolute bg-[#0f0f15]"
                            style={{
                                width: p.size,
                                height: p.size,
                                left: `${p.x}%`,
                                borderRadius: p.shape,
                                // Fake 3D lighting purple and cyan edge
                                boxShadow: "inset -3px -3px 15px rgba(138,43,226,0.6), inset 3px 3px 10px rgba(0,255,255,0.2), 0 0 20px rgba(0,0,0,0.8)",
                            }}
                            initial={{ y: "110vh", rotate: 0 }}
                            animate={{
                                y: "-20vh",
                                rotate: 360,
                                x: [0, 80, -80, 0]
                            }}
                            transition={{
                                y: { duration: p.duration, repeat: Infinity, ease: "linear", delay: p.delay },
                                rotate: { duration: p.duration * 0.8, repeat: Infinity, ease: "linear" },
                                x: { duration: p.duration * 0.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
                            }}
                        >
                            {/* Inner crater texture for debris */}
                            <div className="w-1/2 h-1/2 absolute top-1/4 left-1/4 bg-black/40 rounded-full blur-[2px]" />
                        </motion.div>
                    );
                } else {
                    return (
                        <motion.div
                            key={p.id}
                            className="absolute rounded-full mix-blend-screen"
                            style={{
                                width: p.size,
                                height: p.size,
                                left: `${p.x}%`,
                                backgroundColor: p.color,
                                boxShadow: `0 0 ${p.size * 3}px ${p.size}px ${p.color}`,
                            }}
                            initial={{ y: "110vh" }}
                            animate={{
                                y: "-20vh",
                                x: [0, 100, -100, 0],
                                opacity: [0, 1, 1, 0]
                            }}
                            transition={{
                                y: { duration: p.duration, repeat: Infinity, ease: "linear", delay: p.delay },
                                x: { duration: p.duration * 0.4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: p.delay },
                                opacity: { duration: p.duration, repeat: Infinity, ease: "linear", delay: p.delay }
                            }}
                        />
                    );
                }
            })}
        </div>
    );
}
