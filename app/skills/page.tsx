import Skills from "@/components/sections/Skills";

export const metadata = {
    title: "Skills | David Stanley",
};

export default function SkillsPage() {
    return (
        <main className="w-full relative z-10 selection:bg-white selection:text-black min-h-screen pt-12 md:pt-0 bg-transparent">
            <Skills />
        </main>
    );
}
