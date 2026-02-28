import Hero from "@/components/sections/Hero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const marqueeLogos = [
    { name: "Next.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", invert: true },
    { name: "TypeScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", invert: false },
    { name: "Tailwind CSS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", invert: false },
    { name: "Framer Motion", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg", invert: false },
    { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", invert: false },
    { name: "Laravel", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg", invert: false },
    { name: "Node.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg", invert: false },
    { name: "Figma", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", invert: false },
  ];

  return (
    <main className="w-full relative z-10 selection:bg-white selection:text-black min-h-screen bg-transparent overflow-hidden">
      <Hero />

      {/* Giant Tech Marquee Ticker */}
      <section className="py-12 border-y border-white/5 bg-transparent overflow-hidden flex whitespace-nowrap relative">
        {/* Fading Edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee min-w-max gap-20 pr-20 items-center">
          {[...marqueeLogos, ...marqueeLogos].map((tool, i) => (
            <div key={i} className="flex items-center justify-center opacity-40 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tool.url}
                alt={tool.name}
                className={`h-16 object-contain ${tool.invert ? 'invert' : ''}`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Statement Snippet */}
      <section className="py-32 px-6 md:px-20 max-w-7xl mx-auto flex flex-col items-center text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.015] rounded-full blur-[120px] pointer-events-none" />

        <h2 className="text-2xl md:text-5xl text-white/50 font-light leading-snug md:leading-snug max-w-5xl mb-12 tracking-tight z-10">
          I craft digital experiences bridging the gap between <span className="text-white font-medium">elegant interactive design</span> and <span className="text-white font-medium">robust backend architectures</span>.
          Currently turning complex problems into simple interfaces.
        </h2>
        <Link href="/about" className="z-10 inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-mono text-xs tracking-widest hover:bg-white hover:text-black transition-all">
          DISCOVER MY JOURNEY <ArrowRight size={16} />
        </Link>
      </section>

      {/* Featured Showcase Preview */}
      <section className="py-20 px-6 md:px-20 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h3 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-3">Selected Work</h3>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">Highlight.</h2>
          </div>
          <Link href="/projects" className="text-xs font-mono tracking-widest border-b border-white/20 pb-1 text-white/50 hover:text-white hover:border-white transition-colors flex items-center gap-2">
            VIEW ALL PROJECTS <ArrowRight size={14} />
          </Link>
        </div>

        <div className="w-full h-[500px] md:h-[700px] rounded-3xl overflow-hidden relative group border border-white/5 flex items-center justify-center bg-[#050505]">
          <div className={`absolute inset-0 bg-[url('data:image/svg+xml;utf8,%3svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E')] opacity-[0.03] mix-blend-overlay`}></div>

          {/* Dynamic Abstract Sphere */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-1000 ease-out"
              style={{ background: "conic-gradient(from 90deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)" }} />
          </div>

          {/* Mockup UI Window */}
          <div className="w-[90%] md:w-[70%] h-[80%] bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden group-hover:-translate-y-4 group-hover:border-white/20 transition-all duration-700 ease-out z-10">
            <div className="h-12 border-b border-white/10 flex items-center px-6 gap-2 bg-gradient-to-r from-white/[0.05] to-transparent">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30" />
              <span className="ml-4 font-mono text-[10px] text-white/30 tracking-widest uppercase">dashboard.exe</span>
            </div>
            <div className={`flex-1 p-8 flex flex-col justify-center items-center text-center bg-[url('data:image/svg+xml;utf8,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h1v20H0V0zm20 19v1H0v-1h20z" fill="rgba(255,255,255,0.02)" fill-rule="evenodd"/%3E%3C/svg%3E')]`}>
              <h4 className="text-3xl md:text-5xl font-bold mb-4 tracking-tighter">Ultimate CRM OS</h4>
              <p className="text-white/40 max-w-md mb-8 leading-relaxed">A high-performance management panel built with Next.js & Prisma. Architected for speed and scalability.</p>
              <Link href="/projects" className="px-8 py-3 rounded-full bg-white text-black font-semibold text-sm hover:scale-105 transition-transform flex items-center gap-2">
                Explore Ecosystem <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mini CTA Footer Pre-lude */}
      <section className="mt-20 py-32 px-6 text-center relative overflow-hidden bg-transparent">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05)_0%,transparent_50%)] pointer-events-none" />
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 z-10 relative">Ready to build?</h2>
        <p className="text-white/40 mb-12 max-w-xl mx-auto text-lg z-10 relative">Whether it&apos;s a new a product, a refactor, or a collaboration, I&apos;m currently open to exciting opportunities.</p>
        <Link href="/contact" className="z-10 relative inline-flex items-center gap-3 px-10 py-5 rounded-full bg-white text-black font-semibold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.2)]">
          Start a Conversation <ArrowRight size={20} />
        </Link>
      </section>

    </main>
  );
}
