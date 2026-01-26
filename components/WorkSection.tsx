'use client';

import { projects } from '@/data/projects';
import ProjectCard3D from './ProjectCard3D';

export default function WorkSection() {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="mb-12">
                <h2 className="text-4xl font-bold mb-4">Selected Work</h2>
                <div className="h-1 w-20 bg-white/20 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard3D key={index} project={project} />
                ))}
            </div>
        </section>
    );
}
