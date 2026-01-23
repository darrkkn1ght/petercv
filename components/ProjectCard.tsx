'use client';

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    link?: string;
    color?: string;
}

export default function ProjectCard({ title, description, tags, link, color = "from-purple-500 to-pink-500" }: ProjectCardProps) {
    return (
        <a
            href={link || '#'}
            className="group relative block p-6 bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
        >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-20 blur-2xl rounded-full group-hover:opacity-40 transition-opacity`} />

            <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-white transition-colors">{title}</h3>
                <p className="text-gray-400 mb-4 text-sm line-clamp-3">{description}</p>

                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </a>
    );
}
