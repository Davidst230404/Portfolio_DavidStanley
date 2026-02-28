"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";

export default function Contact() {
    const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");
    const [selectedService, setSelectedService] = useState("SaaS Development");

    const services = [
        "SaaS Development",
        "E-Commerce",
        "UI/UX Design",
        "Mobile App",
        "Other"
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("loading");
        setTimeout(() => {
            setFormState("success");
            setTimeout(() => setFormState("idle"), 3000);
        }, 1500);
    };

    const socials = [
        {
            name: "LinkedIn",
            url: "https://linkedin.com/",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg"
        },
        {
            name: "GitHub",
            url: "https://github.com/",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
            invert: true
        },
        {
            name: "Twitter",
            url: "https://twitter.com/",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/twitter/twitter-original.svg"
        }
    ];

    return (
        <section id="contact" className="relative w-full py-32 px-6 md:px-20 overflow-hidden bg-transparent text-white min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">

                {/* Left Column: Contact Details & Socials */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-sm font-mono tracking-[0.4em] uppercase text-white/40 mb-6">Contact</h2>
                        <h3 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-8">
                            Let&apos;s start <br />
                            <span className="text-white/30 italic font-light">something</span> <br />
                            new.
                        </h3>
                        <p className="text-white/50 text-lg mb-12 max-w-md leading-relaxed">
                            Have an idea? Or just want to say hi? I&apos;m always open to discussing new projects and creative opportunities.
                        </p>
                    </motion.div>

                    {/* Contact Channels */}
                    <div className="flex flex-col gap-6 mb-16">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="flex items-center gap-4 group cursor-pointer"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                                <Mail size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Email Me</p>
                                <p className="text-white/80 font-medium">davidstanley@email.com</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center gap-4 group cursor-pointer"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Location</p>
                                <p className="text-white/80 font-medium">Yogyakarta, Indonesia</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Original Social Logos */}
                    <div className="flex items-center gap-8">
                        {socials.map((social, i) => (
                            <motion.a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className="group flex flex-col items-center gap-2"
                            >
                                <div className={`w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center p-3.5 group-hover:border-white/40 group-hover:bg-white/10 transition-all duration-300`}>
                                    <img
                                        src={social.logo}
                                        alt={social.name}
                                        className={`w-full h-full object-contain transition-transform group-hover:scale-110 ${social.invert ? 'invert' : ''}`}
                                    />
                                </div>
                                <span className="text-[10px] font-mono text-white/30 group-hover:text-white transition-colors uppercase tracking-widest">{social.name}</span>
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Right Column: Enhanced Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-7 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.4)]"
                >
                    <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                        {/* Service Selection */}
                        <div>
                            <p className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-4">I&apos;m interested in...</p>
                            <div className="flex flex-wrap gap-3">
                                {services.map((service) => (
                                    <button
                                        key={service}
                                        type="button"
                                        onClick={() => setSelectedService(service)}
                                        className={`px-5 py-2.5 rounded-full text-xs font-mono transition-all border ${selectedService === service
                                            ? "bg-white text-black border-white"
                                            : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                                            }`}
                                    >
                                        {service}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Name */}
                            <div className="relative group">
                                <input
                                    type="text"
                                    id="contact-name"
                                    required
                                    className="w-full bg-transparent border-b border-white/20 py-4 outline-none text-white text-lg focus:border-white transition-colors peer placeholder-transparent"
                                    placeholder="Name"
                                />
                                <label
                                    htmlFor="contact-name"
                                    className="absolute left-0 top-4 text-white/40 text-lg transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-white/60 peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-white/60"
                                >
                                    Full Name
                                </label>
                            </div>

                            {/* Email */}
                            <div className="relative group">
                                <input
                                    type="email"
                                    id="contact-email"
                                    required
                                    className="w-full bg-transparent border-b border-white/20 py-4 outline-none text-white text-lg focus:border-white transition-colors peer placeholder-transparent"
                                    placeholder="Email"
                                />
                                <label
                                    htmlFor="contact-email"
                                    className="absolute left-0 top-4 text-white/40 text-lg transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-white/60 peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-white/60"
                                >
                                    Email Address
                                </label>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="relative group">
                            <textarea
                                id="contact-message"
                                required
                                rows={4}
                                className="w-full bg-transparent border-b border-white/20 py-4 outline-none text-white text-lg focus:border-white transition-colors peer resize-none placeholder-transparent"
                                placeholder="Message"
                            />
                            <label
                                htmlFor="contact-message"
                                className="absolute left-0 top-4 text-white/40 text-lg transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-white/60 peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-white/60"
                            >
                                Your Message
                            </label>
                        </div>

                        {/* Submit */}
                        <button
                            disabled={formState !== "idle"}
                            className="w-full md:w-fit self-end flex items-center justify-center gap-4 bg-white text-black px-12 py-5 rounded-full font-bold text-sm tracking-widest hover:scale-105 transition-transform disabled:opacity-80 disabled:hover:scale-100 disabled:cursor-not-allowed group relative overflow-hidden"
                        >
                            <span className="relative z-10 transition-transform group-hover:-translate-x-1">
                                {formState === "idle" ? "SEND INQUIRY" : formState === "loading" ? "SENDING..." : "SENT SUCCESS"}
                            </span>
                            {formState === "idle" && <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />}
                            {formState === "success" && <Check size={18} className="relative z-10" />}
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
