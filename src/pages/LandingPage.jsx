import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center px-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Resume Builder</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-6 max-w-4xl">
                Build a Resume <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">That Gets Read.</span>
            </h1>

            <p className="text-xl text-gray-500 max-w-2xl mb-10 leading-relaxed">
                Create a professional, ATS-friendly resume in minutes. No clutter, just clean design and powerful content structure.
            </p>

            <Link
                to="/builder"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold text-lg hover:bg-gray-800 transition-all hover:scale-[1.02] shadow-xl shadow-gray-200"
            >
                Start Building
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl text-left">
                <Feature
                    title="Smart Formatting"
                    desc="Automatic layouts requiring zero design skills. Always looks professional."
                />
                <Feature
                    title="Real-time Preview"
                    desc="See changes instantly as you type. What you see is what you get."
                />
                <Feature
                    title="ATS Friendly"
                    desc="Clean code and structure ensuring you pass the robot screening."
                />
            </div>

            <footer className="mt-20 text-gray-400 text-sm pb-8">
                © {new Date().getFullYear()} AI Resume Builder • v1.0.1
            </footer>
        </div>
    );
};

const Feature = ({ title, desc }) => (
    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500 leading-relaxed">{desc}</p>
    </div>
);

export default LandingPage;
