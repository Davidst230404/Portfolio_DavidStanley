import Projects from "@/components/sections/Projects";

export const metadata = {
    title: "Projects | David Stanley",
};

export default function ProjectsPage() {
    return (
        <main className="w-full relative z-10 selection:bg-white selection:text-black min-h-screen pt-12 md:pt-0 bg-transparent">
            <Projects />
        </main>
    );
}
