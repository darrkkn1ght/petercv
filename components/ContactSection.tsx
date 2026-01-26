'use client';

export default function ContactSection() {
    return (
        <section className="py-32 px-6 flex flex-col items-center justify-center text-center bg-gradient-to-b from-transparent to-white/5">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">Let's Create.</h2>
            <p className="text-gray-400 max-w-xl mb-12 text-lg">
                Available for freelance projects and new opportunities. Drop me a line if you want to build something extraordinary.
            </p>

            <a
                href="peteradewaletomiwa@gmail.com"
                className="px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
            >
                Get in Touch
            </a>

            <div className="mt-16 flex gap-8 text-gray-500">
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">GitHub</a>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
        </section>
    );
}
