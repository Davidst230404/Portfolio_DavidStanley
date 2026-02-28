"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Insights() {
    const [hoveredArticle, setHoveredArticle] = useState<string | null>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth out mouse movement for thumbnail
    const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
    const thumbnailX = useSpring(mouseX, springConfig);
    const thumbnailY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Offset by half thumbnail width/height to center it on cursor
            mouseX.set(e.clientX - 100);
            mouseY.set(e.clientY - 100);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    const articles = [
        {
            id: "1",
            title: "Building Scalable Architecture with Next.js",
            date: "Feb 20, 2026",
            readTime: "5 min read",
            views: "1,204",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
        },
        {
            id: "2",
            title: "The Art of Micro-Interactions in UI Design",
            date: "Jan 12, 2026",
            readTime: "4 min read",
            views: "890",
            image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=800&auto=format&fit=crop"
        },
        {
            id: "3",
            title: "Optimizing PostgreSQL Queries for Performance",
            date: "Dec 05, 2025",
            readTime: "7 min read",
            views: "2,150",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop"
        }
    ];

    return (
        <section className="relative w-full py-32 px-6 md:px-20 overflow-hidden bg-transparent text-white">
            <div className="max-w-4xl mx-auto z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 border-b border-white/10 pb-8"
                >
                    <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-3">The Thought Leader</h2>
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tighter">Insights & Writing.</h3>
                </motion.div>

                <div className="flex flex-col">
                    {articles.map((article, idx) => (
                        <motion.a
                            href="#"
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            onMouseEnter={() => setHoveredArticle(article.image)}
                            onMouseLeave={() => setHoveredArticle(null)}
                            className="group py-8 md:py-12 border-b border-white/5 hover:border-white/20 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                            <div className="flex flex-col gap-2">
                                <span className="text-xs font-mono text-white/40">{article.date}</span>
                                <h4 className="text-2xl md:text-3xl font-medium tracking-tight group-hover:text-white/80 transition-colors">{article.title}</h4>
                            </div>
                            <div className="flex items-center gap-6 text-sm font-mono text-white/40">
                                <span>{article.readTime}</span>
                                <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> {article.views} views</span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>

            {/* Floating Image Thumbnail (visible only on hover) */}
            <motion.div
                className="fixed top-0 left-0 w-[200px] h-[260px] rounded-xl overflow-hidden pointer-events-none z-50 mix-blend-luminosity opacity-0"
                style={{
                    x: thumbnailX,
                    y: thumbnailY,
                }}
                animate={{
                    opacity: hoveredArticle ? 0.8 : 0,
                    scale: hoveredArticle ? 1 : 0.8,
                }}
                transition={{ duration: 0.2 }}
            >
                {hoveredArticle && (
                    <Image
                        src={hoveredArticle}
                        alt="Article thumbnail"
                        fill
                        className="object-cover object-center grayscale"
                    />
                )}
            </motion.div>
        </section>
    );
}
