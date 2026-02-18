import React from 'react';
import { useLocation } from 'react-router-dom';

const stepContent = {
    '01-problem': {
        title: 'Define the Problem',
        description: 'Identify the core problem your AI Resume Builder solves. Who is it for? What pain points does it address?',
    },
    '02-market': {
        title: 'Market Research',
        description: 'Analyze existing solutions. What makes your builder unique? (e.g., ATS compliance, specific templates)',
    },
    '03-architecture': {
        title: 'System Architecture',
        description: 'Design the high-level architecture. Frontend (React), Backend (Node/Python), Database (PostgreSQL/Mongo), AI Model (OpenAI/Gemini).',
    },
    '04-hld': {
        title: 'High Level Design',
        description: 'Map out the major components and data flow. User uploads resume -> Parser -> AI Enhancer -> PDF Generator.',
    },
    '05-lld': {
        title: 'Low Level Design',
        description: 'Define class structures, API endpoints, and database schemas in detail.',
    },
    '06-build': {
        title: 'Development Phase',
        description: 'Start coding! Build the core features: Auth, Resume Form, AI Integration.',
    },
    '07-test': {
        title: 'Testing & QA',
        description: 'Run unit tests, integration tests, and user acceptance testing. Ensure generated resumes are error-free.',
    },
    '08-ship': {
        title: 'Ship It',
        description: 'Deploy your application. Prepare release notes and marketing materials.',
    }
};

const StepPage = () => {
    const location = useLocation();
    const slug = location.pathname.split('/').pop();
    const content = stepContent[slug] || { title: 'Unknown Step', description: 'Step content not found.' };

    return (
        <div className="space-y-6">
            <header className="border-b border-gray-100 pb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{content.title}</h1>
                <p className="text-lg text-gray-600 leading-relaxed">{content.description}</p>
            </header>

            <div className="prose max-w-none text-gray-600">
                <p>
                    Follow the instructions in the <strong>Build Panel</strong> on the right to complete this step.
                </p>
                <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 mt-6">
                    <h3 className="text-indigo-900 font-semibold mb-2">Step Goal</h3>
                    <p className="text-indigo-700">
                        Generate the necessary artifacts for standard <strong>{content.title}</strong> and verify them to unlock the next stage.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StepPage;
