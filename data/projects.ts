export interface Project {
    title: string;
    description: string;
    tags: string[];
    image: string;
    link?: string;
    color: string;
}

export const projects: Project[] = [
    {
        title: "Habitify",
        description: "Multi-screen React Native app for habit tracking with local storage, user onboarding, and progress visualization.",
        tags: ["React Native", "AsyncStorage", "Mobile"],
        image: "/projects/habitify.png",
        color: "from-blue-600 to-indigo-600"
    },
    {
        title: "ShopNow",
        description: "Full-featured e-commerce mobile app with product search, cart management, and Firebase backend.",
        tags: ["React Native", "Expo", "Firebase"],
        image: "/projects/shopnow.png",
        color: "from-orange-500 to-red-500"
    },
    {
        title: "Salesly",
        description: "Advanced admin dashboard with real-time data visualization, interactive charts, and PHP backend.",
        tags: ["React", "Chart.js", "PHP"],
        image: "/projects/salesly.png",
        color: "from-purple-500 to-pink-500"
    },
    {
        title: "Taskly",
        description: "Modern startup landing page with smooth scroll animations, GSAP, and advanced form validation.",
        tags: ["React", "GSAP", "Tailwind"],
        image: "/projects/taskly.png",
        color: "from-green-400 to-emerald-600"
    },
    {
        title: "Haven Word Church",
        description: "Official website for Haven Word Church, featuring event management and media streaming.",
        tags: ["Web Design", "Development"],
        image: "/projects/haven-word-church.png",
        color: "from-yellow-400 to-orange-500"
    },
    {
        title: "Tamberma Restaurant",
        description: "Digital presence for Tamberma Restaurant, showcasing menus and reservation systems.",
        tags: ["Web Design", "UI/UX"],
        image: "/projects/tamberma-restaurant.png",
        color: "from-red-500 to-rose-700"
    }
];

export const skills = {
    frontend: ["React", "React Native", "Next.js", "Three.js", "GSAP", "Tailwind CSS"],
    backend: ["PHP", "MySQL", "Node.js", "Firebase", "REST APIs"],
    tools: ["Git", "Framer", "VS Code", "Postman"]
};

export const personalInfo = {
    name: "Adewale Peter Tomiwa",
    role: "Full-Stack Engineer & Creative Developer",
    email: "peterandy888@gmail.com",
    phone: "+234 812 974 4447",
    location: "Ibadan, Nigeria",
    socials: {
        github: "https://github.com/darrkkn1ght",
        linkedin: "#",
        twitter: "#"
    }
};
