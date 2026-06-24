// src/data.tsx
import {
    Code2, Server, Terminal, Database, Cloud, PenTool, 
    ShoppingCart, Activity, Home, Smartphone,
    Globe, Network, FileCode, Layers
} from 'lucide-react';

export const developerProfile = {
    name: "Duwini Dharmasena",
    title: "IT Undergraduate & Full-Stack Developer",
    location: "Sri Lanka",
    email: "duwinidharmasena@gmail.com",
    phone: "+94 702266312",
    linkedin: "Duwini Dharmasena",
    github: "duwi2002",
    instagram: "", 
    tiktok: "", 
    youtube: "", 
    avatarUrl: "/profile.jpg",
    description: "I'm a passionate IT undergraduate and full-stack developer with a strong focus on Artificial Intelligence and Machine Learning. I love designing, evaluating, and deploying intelligent systems to solve real-world problems.",
    bio: "BSc (Hons) Information Technology undergraduate, specializing in Information Technology, with a strong focus and interest in Artificial Intelligence and Machine Learning. Hands-on experience in Python, data handling, SQL databases, and full-stack development, with exposure to Generative AI, cloud computing, and AI-driven research. Currently researching AI-based route optimization for autonomous ships using weather and traffic data. Passionate about designing, evaluating, and deploying intelligent systems to solve real-world problems.",
    stats: {
        education: "4+",
        experience: "3+ Years",
        projects: "15+"
    },
    tags: ["AI/ML", "Full-Stack", "Java", "MERN Stack"]
};

export const skillsData = [
    { name: "Python", icon: <Terminal size={24} /> },
    { name: "Java", icon: <Code2 size={24} /> },
    { name: "JavaScript", icon: <FileCode size={24} /> },
    { name: "C/C++", icon: <Code2 size={24} /> },
    { name: "Kotlin", icon: <Smartphone size={24} /> },
    { name: "SQL Databases", icon: <Database size={24} /> },
    { name: "MERN Stack", icon: <Layers size={24} /> },
    { name: "Spring Boot", icon: <Server size={24} /> },
    { name: "Linux", icon: <Terminal size={24} /> },
    { name: "HTML/CSS", icon: <Globe size={24} /> },
    { name: "Figma", icon: <PenTool size={24} /> },
    { name: "Cloud Computing", icon: <Cloud size={24} /> }
];

export const projectsData = [
    {
        title: "UniHub: University Portal",
        description: "Enterprise-grade platform integrating academic support, facility management, and campus services with real-time features and AI integration.",
        tech: ["MERN Stack", "Socket.io", "Gemini AI", "OpenAI"],
        image: <Home size={32} />
    },
    {
        title: "OceanCare: Maritime Platform",
        description: "Responsive web application to manage onboard patient data, medical inventory, and emergency workflows with offline access functionality.",
        tech: ["MongoDB", "Express", "React", "Node.js"],
        image: <Activity size={32} />
    },
    {
        title: "Smart Campus Platform",
        description: "Secure full-stack platform featuring decoupled modules for resource booking, ticket tracking, and real-time WebSocket notifications.",
        tech: ["Spring Boot", "React (Vite)", "JWT", "OAuth"],
        image: <Network size={32} />
    },
    {
        title: "Online Health Management",
        description: "Java-based application using OOP principles to handle patient records, appointments, and medical data.",
        tech: ["Java", "MySQL", "OOP"],
        image: <Activity size={32} />
    },
    {
        title: "Duwi's Batter & Wellness",
        description: "Android applications focusing on clean UI/UX, navigation, and basic data storage.",
        tech: ["Android Studio", "Kotlin", "XML", "Figma"],
        image: <Smartphone size={32} />
    },
    {
        title: "Online Land Sales System",
        description: "System using OOP principles to manage property listings, customer data, and transactions with a relational database.",
        tech: ["C++", "SQL", "OOP"],
        image: <ShoppingCart size={32} />
    }
];

export const researchFocus = {
    title: "Coastal Adaptive Routing Algorithm (CARA)",
    badge: "RESEARCH PROJECT",
    description: "Designing a dynamic navigation framework (CARA) that processes real-time bathymetric, traffic, and weather data to calculate localized coastal complexity scores. Proposing a rule-based mechanism to adaptively switch routing strategies (including A*), aiming to outperform static models (GA, PSO) in safety and fuel efficiency.",
    metrics: [
        { title: "Safety", detail: "Collision avoidance & risk mitigation" },
        { title: "Efficiency", detail: "Fuel optimization algorithms" },
        { title: "Reliability", detail: "Dynamic strategy switching" }
    ]
};

export const timelineData = [
    {
        year: "2023 - Present",
        title: "BSc (Hons) Information Technology",
        institution: "Specialized in Information Technology",
        details: "3rd Year Ongoing - Focusing on AI, Machine Learning & Full-stack development"
    },
    {
        year: "2024",
        title: "Certifications & Diplomas",
        institution: "Multiple Institutes",
        details: "Foundations of Cyber Security, Diploma in IT (ESOFT), Diploma in English (ESOFT)"
    },
    {
        year: "2022/23",
        title: "GCE Advanced Level",
        institution: "Physical Science Stream",
        details: "Sat for A/L Examination"
    },
    {
        year: "2018",
        title: "GCE Ordinary Level",
        institution: "Secondary Education",
        details: "Sat for O/L Examination"
    }
];
