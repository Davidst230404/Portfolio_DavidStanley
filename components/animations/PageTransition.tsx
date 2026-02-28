"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Code2 } from "lucide-react";

export default function PageTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isLoading, setIsLoading] = useState(false);
    const [displayChildren, setDisplayChildren] = useState(children);
    const [prevPathname, setPrevPathname] = useState(pathname);

    useEffect(() => {
        if (pathname !== prevPathname) {
            setIsLoading(true);
            const timer = setTimeout(() => {
                setDisplayChildren(children);
                setIsLoading(false);
                setPrevPathname(pathname);
            }, 800);
            return () => clearTimeout(timer);
        } else {
            setDisplayChildren(children);
        }
    }, [pathname, children, prevPathname]);

    return (
        <>
            {/* Page Loading Overlay */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        key="page-loader"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
                    >
                        {/* Loading Animation */}
                        <div className="flex flex-col items-center gap-6">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            >
                                <Code2 className="w-10 h-10 text-white/80" />
                            </motion.div>
                            <div className="flex gap-1.5">
                                {[0, 1, 2].map((i) => (
                                    <motion.div
                                        key={i}
                                        className="w-2 h-2 rounded-full bg-white/60"
                                        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                                        transition={{
                                            duration: 0.8,
                                            repeat: Infinity,
                                            delay: i * 0.15,
                                            ease: "easeInOut",
                                        }}
                                    />
                                ))}
                            </div>
                            <p className="text-xs font-mono tracking-[0.3em] text-white/40 uppercase">Loading</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Page Content with fade-in */}
            <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
                {displayChildren}
            </motion.div>
        </>
    );
}
