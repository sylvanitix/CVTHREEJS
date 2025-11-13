// Données du CV et du Portfolio
export const cvData = {
    personalInfo: {
        name: "Votre Nom",
        title: "Développeur Full Stack",
        email: "votre.email@example.com",
        phone: "+33 6 12 34 56 78",
        location: "Paris, France",
        website: "www.votre-site.com"
    },

    summary: "Développeur passionné avec une expertise en développement web moderne et en visualisation 3D. Spécialisé dans la création d'expériences utilisateur innovantes.",

    experience: [
        {
            title: "Développeur Senior Full Stack",
            company: "Tech Company",
            period: "2021 - Présent",
            description: "Développement d'applications web modernes avec React, Node.js et Three.js",
            achievements: [
                "Création de visualisations 3D interactives",
                "Amélioration des performances de 40%",
                "Mentorat de développeurs juniors"
            ]
        },
        {
            title: "Développeur Front-End",
            company: "Digital Agency",
            period: "2019 - 2021",
            description: "Création d'interfaces utilisateur réactives et accessibles",
            achievements: [
                "Développement de 15+ sites web responsive",
                "Implémentation de tests automatisés",
                "Migration vers React et Vue.js"
            ]
        }
    ],

    education: [
        {
            degree: "Master en Informatique",
            school: "École d'Ingénieurs",
            period: "2017 - 2019",
            details: "Spécialisation en développement web et intelligence artificielle"
        },
        {
            degree: "Licence en Informatique",
            school: "Université",
            period: "2014 - 2017",
            details: "Formation générale en informatique et programmation"
        }
    ],

    skills: {
        frontend: ["JavaScript", "React", "Vue.js", "Three.js", "HTML5", "CSS3", "WebGL"],
        backend: ["Node.js", "Python", "Express", "MongoDB", "PostgreSQL"],
        tools: ["Git", "Docker", "Webpack", "Vite", "Jest"],
        soft: ["Travail d'équipe", "Communication", "Résolution de problèmes", "Créativité"]
    }
};

export const portfolioData = {
    projects: [
        {
            id: 1,
            title: "Visualisation 3D Interactive",
            category: "WebGL",
            description: "Application de visualisation de données en 3D utilisant Three.js et D3.js",
            technologies: ["Three.js", "React", "D3.js", "WebGL"],
            image: "project1",
            link: "#",
            featured: true,
            year: 2024
        },
        {
            id: 2,
            title: "Plateforme E-commerce",
            category: "Full Stack",
            description: "Plateforme de commerce électronique complète avec paiement intégré",
            technologies: ["React", "Node.js", "MongoDB", "Stripe"],
            image: "project2",
            link: "#",
            featured: true,
            year: 2023
        },
        {
            id: 3,
            title: "Dashboard Analytics",
            category: "Data Viz",
            description: "Tableau de bord d'analyse de données en temps réel",
            technologies: ["Vue.js", "Chart.js", "WebSocket", "Express"],
            image: "project3",
            link: "#",
            featured: false,
            year: 2023
        },
        {
            id: 4,
            title: "Application Mobile",
            category: "Mobile",
            description: "Application de gestion de tâches avec synchronisation cloud",
            technologies: ["React Native", "Firebase", "Redux"],
            image: "project4",
            link: "#",
            featured: false,
            year: 2022
        },
        {
            id: 5,
            title: "Site Web Corporate",
            category: "Web Design",
            description: "Site vitrine moderne pour entreprise avec animations",
            technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
            image: "project5",
            link: "#",
            featured: false,
            year: 2022
        }
    ],

    categories: ["Tous", "WebGL", "Full Stack", "Data Viz", "Mobile", "Web Design"]
};
