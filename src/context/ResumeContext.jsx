import React, { createContext, useContext, useState, useEffect } from 'react';

const ResumeContext = createContext();

const initialData = {
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        github: '',
        linkedin: '',
    },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: '',
};

const sampleData = {
    personalInfo: {
        fullName: 'Alex Morgan',
        email: 'alex.morgan@example.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        github: 'github.com/alexmorgan',
        linkedin: 'linkedin.com/in/alexmorgan',
    },
    summary: 'Senior Software Engineer with 6+ years of experience in full-stack development. Proven track record of leading teams and delivering scalable web applications. Passionate about AI integration and clean architecture.',
    education: [
        {
            id: 1,
            school: 'University of Technology',
            degree: 'B.S. Computer Science',
            year: '2016 - 2020',
        }
    ],
    experience: [
        {
            id: 1,
            role: 'Senior Developer',
            company: 'Tech Solutions Inc.',
            duration: '2022 - Present',
            description: 'Led migration of legacy monolith to microservices. improved system uptime by 99.9%.',
        },
        {
            id: 2,
            role: 'Software Engineer',
            company: 'Startup Hub',
            duration: '2020 - 2022',
            description: 'Developed core features for the main product using React and Node.js.',
        }
    ],
    projects: [
        {
            id: 1,
            name: 'AI Resume Builder',
            description: 'A React-based application for generating ATS-friendly resumes with AI assistance.',
            link: 'github.com/alexmorgan/resume-builder',
        }
    ],
    skills: 'JavaScript, React, Node.js, Python, AWS, Docker, GraphQL, TypeScript',
};

export const ResumeProvider = ({ children }) => {
    const [resumeData, setResumeData] = useState(() => {
        const saved = localStorage.getItem('ai_resume_data');
        return saved ? JSON.parse(saved) : initialData;
    });

    useEffect(() => {
        localStorage.setItem('ai_resume_data', JSON.stringify(resumeData));
    }, [resumeData]);

    const updatePersonalInfo = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [field]: value }
        }));
    };

    const updateSection = (section, value) => {
        setResumeData(prev => ({ ...prev, [section]: value }));
    };

    const addEntry = (section, entry) => {
        setResumeData(prev => ({
            ...prev,
            [section]: [...prev[section], { ...entry, id: Date.now() }]
        }));
    };

    const removeEntry = (section, id) => {
        setResumeData(prev => ({
            ...prev,
            [section]: prev[section].filter(item => item.id !== id)
        }));
    };

    const loadSampleData = () => {
        setResumeData(sampleData);
    };

    const clearData = () => {
        setResumeData(initialData);
    };

    return (
        <ResumeContext.Provider value={{
            resumeData,
            updatePersonalInfo,
            updateSection,
            addEntry,
            removeEntry,
            loadSampleData,
            clearData
        }}>
            {children}
        </ResumeContext.Provider>
    );
};

export const useResume = () => useContext(ResumeContext);
