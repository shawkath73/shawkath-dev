"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

// Initial default data
const initialData = {
    hero: {
        title: "Welcome to My Portfolio",
        subtitle: "Full Stack Developer & Creative Designer",
        description: "I create beautiful, functional, and user-friendly digital experiences.",
        cta: "Get In Touch"
    },
    about: {
        title: "About Me",
        description: "I'm a passionate developer with expertise in modern web technologies. I love creating innovative solutions that make a difference.",
        skills: ["React", "Next.js", "Node.js", "Three.js", "Tailwind CSS", "MongoDB"],
        image: "/about-image.jpg"
    },
    services: [
        {
            id: 1,
            title: "Web Development",
            description: "Building responsive and performant web applications using modern frameworks.",
            icon: "Code"
        },
        {
            id: 2,
            title: "UI/UX Design",
            description: "Creating beautiful and intuitive user interfaces with great user experience.",
            icon: "Palette"
        },
        {
            id: 3,
            title: "3D Graphics",
            description: "Developing immersive 3D experiences using Three.js and WebGL.",
            icon: "Box"
        }
    ],
    experience: [
        {
            id: 1,
            company: "Tech Company",
            position: "Senior Developer",
            duration: "2022 - Present",
            description: "Leading development of cutting-edge web applications."
        },
        {
            id: 2,
            company: "Design Studio",
            position: "Full Stack Developer",
            duration: "2020 - 2022",
            description: "Developed and maintained multiple client projects."
        }
    ],
    blog: [
        {
            id: 1,
            title: "Getting Started with Next.js 14",
            excerpt: "Learn how to build modern web applications with Next.js 14 and React Server Components.",
            date: "2024-01-15",
            image: "/blog-1.jpg",
            category: "Web Development"
        },
        {
            id: 2,
            title: "Mastering Three.js",
            excerpt: "A comprehensive guide to creating stunning 3D graphics on the web.",
            date: "2024-01-10",
            image: "/blog-2.jpg",
            category: "3D Graphics"
        }
    ],
    contact: {
        email: "hello@portfolio.com",
        phone: "+1 234 567 8900",
        location: "San Francisco, CA",
        social: {
            github: "https://github.com",
            linkedin: "https://linkedin.com",
            twitter: "https://twitter.com"
        }
    }
};

export function DataProvider({ children }) {
    const [data, setData] = useState(initialData);

    useEffect(() => {
        // Load data from localStorage
        const savedData = localStorage.getItem('portfolioData');
        if (savedData) {
            try {
                setData(JSON.parse(savedData));
            } catch (e) {
                console.error('Error loading data:', e);
            }
        }
    }, []);

    const updateData = (section, newData) => {
        setData(prev => {
            const updated = { ...prev, [section]: newData };
            localStorage.setItem('portfolioData', JSON.stringify(updated));
            return updated;
        });
    };

    const addItem = (section, item) => {
        setData(prev => {
            const updated = {
                ...prev,
                [section]: Array.isArray(prev[section])
                    ? [...prev[section], { ...item, id: Date.now() }]
                    : prev[section]
            };
            localStorage.setItem('portfolioData', JSON.stringify(updated));
            return updated;
        });
    };

    const updateItem = (section, id, updatedItem) => {
        setData(prev => {
            const updated = {
                ...prev,
                [section]: prev[section].map(item =>
                    item.id === id ? { ...item, ...updatedItem } : item
                )
            };
            localStorage.setItem('portfolioData', JSON.stringify(updated));
            return updated;
        });
    };

    const deleteItem = (section, id) => {
        setData(prev => {
            const updated = {
                ...prev,
                [section]: prev[section].filter(item => item.id !== id)
            };
            localStorage.setItem('portfolioData', JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <DataContext.Provider value={{ data, updateData, addItem, updateItem, deleteItem }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within DataProvider');
    }
    return context;
}
