'use client';

import ProjectCard from './ProjectCard';

const projects = [
    {
        title: "E-Commerce Rebrand",
        description: "A complete visual overhaul for a major fashion retailer, focusing on high-performance animations and seamless user experience.",
        tags: ["Next.js", "Three.js", "Shopify"],
        color: "from-blue-500 to-cyan-500"
    },
    {
        title: "Fintech Dashboard",
        description: "Real-time data visualization platform for crypto analytics. Built with performance and data integrity in mind.",
        tags: ["React", "D3.js", "WebSockets"],
        color: "from-emerald-500 to-green-500"
    },
    {
        title: "Immersive Portfolio",
        description: "Experimental portfolio site featuring WebGL distortions and physics-based interactions.",
        tags: ["WebGL", "GLSL", "React Fiber"],
        color: "from-orange-500 to-red-500"
    },
    {
        title: "AI Chat Interface",
        description: "Next-gen chat application with generative UI elements and streaming responses.",
        tags: ["OpenAI", "Next.js", "Tailwind"],
        color: "from-purple-500 to-indigo-500"
    }
];

export default function WorkSection() {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="mb-12">
                <h2 className="text-4xl font-bold mb-4">Selected Work</h2>
                <div className="h-1 w-20 bg-white/20 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                ))}
            </div>
        </section>
    );
}
