import Contact from "@/components/sections/Contact";

export const metadata = {
    title: "Contact | David Stanley",
};

export default function ContactPage() {
    return (
        <main className="w-full relative z-10 selection:bg-white selection:text-black min-h-screen bg-transparent">
            <Contact />
        </main>
    );
}
