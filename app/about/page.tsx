import About from "@/components/sections/About";

export const metadata = {
    title: "About | David Stanley",
};

export default function AboutPage() {
    return (
        <main className="w-full relative z-10 selection:bg-white selection:text-black min-h-screen bg-transparent">
            <About />
        </main>
    );
}
