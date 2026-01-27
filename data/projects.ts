export interface TechIcon {
    name: string;
    icon: string;  // Devicon class name
}

export interface Project {
    id: string;
    title: string;
    description: string;
    fullDescription: string;
    tags: string[];
    techStack: TechIcon[];
    image: string;
    liveUrl?: string;
    githubUrl?: string;
    color: string;
}

export const projects: Project[] = [
    {
        id: "taskly",
        title: "Taskly",
        description: "Modern startup landing page with smooth animations and conversion-focused design.",
        fullDescription: "Modern startup landing page with smooth scroll animations, advanced form validation, and conversion-focused design. Built to showcase frontend skills in UI/UX and interactivity with buttery-smooth Framer Motion animations.",
        tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Framer Motion"],
        techStack: [
            { name: "React", icon: "devicon-react-original" },
            { name: "TypeScript", icon: "devicon-typescript-plain" },
            { name: "Tailwind", icon: "devicon-tailwindcss-plain" },
            { name: "Vite", icon: "devicon-vitejs-plain" }
        ],
        image: "/projects/taskly.png",
        liveUrl: "https://taskly-landing-page.onrender.com",
        githubUrl: "https://github.com/darrkkn1ght/taskly-landing-page",
        color: "from-green-400 to-emerald-600"
    },
    {
        id: "salesly",
        title: "Salesly",
        description: "Advanced admin dashboard with real-time data visualization and interactive charts.",
        fullDescription: "Advanced admin dashboard with real-time data visualization, interactive charts, and responsive UI. Built with a modern frontend stack featuring React and Chart.js, with a PHP backend for full-stack capabilities.",
        tags: ["React", "Chart.js", "Tailwind CSS", "PHP"],
        techStack: [
            { name: "React", icon: "devicon-react-original" },
            { name: "Tailwind", icon: "devicon-tailwindcss-plain" },
            { name: "PHP", icon: "devicon-php-plain" }
        ],
        image: "/projects/salesly.png",
        liveUrl: "https://salesly-dashboard.onrender.com",
        githubUrl: "https://github.com/darrkkn1ght/salesly-dashboard",
        color: "from-purple-500 to-pink-500"
    },
    {
        id: "shopnow",
        title: "ShopNow",
        description: "Full-featured e-commerce mobile app with seamless shopping experience.",
        fullDescription: "Full-featured e-commerce mobile app with product search, filtering, cart management, and a seamless checkout experience. Designed for mobile-first, intuitive shopping with Firebase backend integration.",
        tags: ["React Native", "Expo", "Firebase"],
        techStack: [
            { name: "React Native", icon: "devicon-react-original" },
            { name: "Firebase", icon: "devicon-firebase-plain" }
        ],
        image: "/projects/shopnow.png",
        liveUrl: "https://shopnow-app-gh5u.onrender.com",
        githubUrl: "https://github.com/darrkkn1ght/shopnow-app",
        color: "from-orange-500 to-red-500"
    },
    {
        id: "habitify",
        title: "Habitify",
        description: "Complete habit-tracking app with progress visualization and daily engagement.",
        fullDescription: "Complete habit-tracking application with user onboarding, progress visualization, and intuitive navigation. Focused on smooth mobile UX and daily engagement features with persistent local storage.",
        tags: ["React Native", "AsyncStorage", "React Navigation"],
        techStack: [
            { name: "React Native", icon: "devicon-react-original" }
        ],
        image: "/projects/habitify.png",
        liveUrl: "https://habitify-app.onrender.com",
        githubUrl: "https://github.com/darrkkn1ght/habitify-app",
        color: "from-blue-600 to-indigo-600"
    },
    {
        id: "tamberma",
        title: "Tamberma Restaurant",
        description: "Modern multi-cuisine restaurant website with elegant glassmorphism design.",
        fullDescription: "Modern multi-cuisine restaurant website featuring animated menus, image galleries, testimonials, and location integration. Built with glassmorphism design and smooth animations for an elegant dining experience.",
        tags: ["React", "Tailwind CSS", "Framer Motion"],
        techStack: [
            { name: "React", icon: "devicon-react-original" },
            { name: "Tailwind", icon: "devicon-tailwindcss-plain" }
        ],
        image: "/projects/tamberma-restaurant.png",
        liveUrl: "https://tamberma-restaurant.onrender.com",
        githubUrl: "https://github.com/darrkkn1ght/tamberma-restaurant",
        color: "from-red-500 to-rose-700"
    },
    {
        id: "haven-word",
        title: "Haven Word Church",
        description: "Official church website with event schedules and welcoming digital presence.",
        fullDescription: "Official website for Haven Word Church, featuring event schedules, sermons, and a welcoming digital presence. Built with a focus on clean UI, accessibility, and easy content management.",
        tags: ["React", "Tailwind CSS", "Deployment"],
        techStack: [
            { name: "React", icon: "devicon-react-original" },
            { name: "Tailwind", icon: "devicon-tailwindcss-plain" }
        ],
        image: "/projects/haven-word-church.png",
        liveUrl: "https://haven-word-church.onrender.com",
        githubUrl: "https://github.com/darrkkn1ght/haven-word-church",
        color: "from-yellow-400 to-orange-500"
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
