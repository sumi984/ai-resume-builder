import React, { useState, useEffect } from 'react';
import { Copy, ArrowRight, CheckCircle, AlertCircle, ImagePlus } from 'lucide-react';

const BuildPanel = ({ onArtifactSubmit, currentStep, hasArtifact, onNext }) => {
    const [artifactLink, setArtifactLink] = useState('');
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        // Reset input on step change
        setArtifactLink('');
    }, [currentStep]);

    const handleCopy = () => {
        // In a real app, this would copy specific prompt text for this step
        navigator.clipboard.writeText(`Build prompt for step ${currentStep}`);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const handleArtifactSubmit = () => {
        if (!artifactLink.trim()) return;
        onArtifactSubmit(artifactLink);
    };

    return (
        <div className="w-[30%] bg-gray-50 border-l border-gray-200 flex flex-col h-[calc(100vh-64px)] overflow-y-auto">
            <div className="p-4 border-b border-gray-100 bg-white">
                <h3 className="font-semibold text-gray-800 mb-1">Build Assistant</h3>
                <p className="text-xs text-gray-500">Use Lovable to build this step</p>
            </div>

            <div className="p-4 flex-1 space-y-6">
                {/* Copy Prompt Section */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        1. Copy Prompt
                    </label>
                    <div className="relative">
                        <textarea
                            className="w-full h-32 p-3 text-sm bg-white border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all text-gray-600"
                            readOnly
                            value={`Prompt for Step ${currentStep}: Create the necessary components and logic...`}
                        />
                        <button
                            onClick={handleCopy}
                            className="absolute bottom-2 right-2 p-1.5 bg-white border border-gray-200 rounded-md hover:bg-gray-50 text-gray-500 hover:text-indigo-600 shadow-sm transition-all"
                            title="Copy to Clipboard"
                        >
                            {isCopied ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {/* Build Link */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        2. Build
                    </label>
                    <a
                        href="https://lovable.dev"
                        target="_blank"
                        className="flex items-center justify-center gap-2 w-full p-2 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-medium"
                    >
                        Open Lovable <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                {/* Verification Section */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        3. Verify & Submit
                    </label>
                    <div className="bg-white p-3 border border-gray-200 rounded-lg space-y-3">
                        <input
                            type="text"
                            placeholder="Paste artifact link or description..."
                            className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-indigo-500"
                            value={artifactLink}
                            onChange={(e) => setArtifactLink(e.target.value)}
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={handleArtifactSubmit}
                                disabled={!artifactLink.trim()}
                                className={`flex-1 py-1.5 px-3 rounded text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${artifactLink.trim()
                                    ? 'bg-green-600 text-white hover:bg-green-700 shadow-sm'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                <CheckCircle className="w-3.5 h-3.5" />
                                It Worked
                            </button>
                            <button className="flex-1 py-1.5 px-3 bg-white border border-gray-200 text-gray-600 rounded text-sm font-medium hover:bg-gray-50 hover:text-red-500 transition-colors flex items-center justify-center gap-1.5">
                                <AlertCircle className="w-3.5 h-3.5" />
                                Error
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {hasArtifact && (
                <div className="p-4 bg-green-50 border-t border-green-100">
                    <div className="flex items-center gap-2 text-green-700 text-sm mb-3">
                        <CheckCircle className="w-4 h-4" />
                        <span>Artifact verified. You can proceed.</span>
                    </div>
                    <button
                        onClick={onNext}
                        className="w-full py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                    >
                        Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default BuildPanel;
