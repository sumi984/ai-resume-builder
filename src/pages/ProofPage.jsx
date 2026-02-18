import React, { useState, useEffect } from 'react';
import { CheckCircle2, Link as LinkIcon, ExternalLink, Copy } from 'lucide-react';

const ProofPage = () => {
    const steps = [
        { id: 1, name: 'Problem Definition' },
        { id: 2, name: 'Market Research' },
        { id: 3, name: 'Architecture' },
        { id: 4, name: 'High Level Design' },
        { id: 5, name: 'Low Level Design' },
        { id: 6, name: 'Build & Implementation' },
        { id: 7, name: 'Testing' },
        { id: 8, name: 'Ship & Deploy' },
    ];

    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deploy: '',
    });
    const [finalStatus, setFinalStatus] = useState('In Progress');

    useEffect(() => {
        // Load saved links
        const savedLinks = localStorage.getItem('rb_proof_links');
        if (savedLinks) setLinks(JSON.parse(savedLinks));
    }, []);

    const handleLinkChange = (key, value) => {
        const newLinks = { ...links, [key]: value };
        setLinks(newLinks);
        localStorage.setItem('rb_proof_links', JSON.stringify(newLinks));
    };

    const isShippable = Object.values(links).every(l => l.startsWith('http')) &&
        steps.every(s => localStorage.getItem(`rb_step_${s.id}_artifact`));

    useEffect(() => {
        if (isShippable) setFinalStatus('Shipped');
        else setFinalStatus('In Progress');
    }, [isShippable]);

    const copySubmission = () => {
        const text = `
Project: AI Resume Builder
Status: ${finalStatus}

Links:
- Lovable: ${links.lovable}
- GitHub: ${links.github}
- Deployed: ${links.deploy}

Completed Steps: 8/8
`.trim();
        navigator.clipboard.writeText(text);
        alert('Submission copied to clipboard!');
    };

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Project Proof & Submission</h1>
                <p className="text-gray-600">Verify your work and generate the final submission.</p>
            </header>

            {/* Step Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {steps.map((step) => {
                    const isComplete = !!localStorage.getItem(`rb_step_${step.id}_artifact`);
                    return (
                        <div key={step.id} className={`p-4 rounded-lg border flex items-center justify-between ${isComplete ? 'bg-green-50 border-green-100' : 'bg-gray-50 border-gray-200'}`}>
                            <span className="font-medium text-gray-700">{step.id}. {step.name}</span>
                            {isComplete ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <span className="text-xs text-gray-400">Pending</span>}
                        </div>
                    );
                })}
            </div>

            {/* Link Inputs */}
            <div className="space-y-4 bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-gray-900">Project Artifacts</h3>
                <div className="space-y-3">
                    {['lovable', 'github', 'deploy'].map((key) => (
                        <div key={key} className="space-y-1">
                            <label className="text-xs font-medium text-gray-500 uppercase">{key} URL</label>
                            <div className="flex items-center gap-2">
                                <LinkIcon className="w-4 h-4 text-gray-400" />
                                <input
                                    type="url"
                                    placeholder={`https://${key === 'deploy' ? 'vercel.com/...' : key + '.com/...'}`}
                                    className="flex-1 p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    value={links[key]}
                                    onChange={(e) => handleLinkChange(key, e.target.value)}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Final Action */}
            <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${isShippable ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    Status: {finalStatus}
                </div>
                <button
                    onClick={copySubmission}
                    className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                >
                    <Copy className="w-4 h-4" />
                    Copy Final Submission
                </button>
            </div>
        </div>
    );
};

export default ProofPage;
