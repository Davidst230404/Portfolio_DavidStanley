import Experience from "@/components/sections/Experience";

export const metadata = {
    title: "Experience | David Stanley",
};

export default function ExperiencePage() {
    return (
        <main className="w-full relative z-10 selection:bg-white selection:text-black min-h-screen pt-12 md:pt-0 bg-transparent">
            <Experience />
        </main>
    );
}
