import React, { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';

const ProofFooter = () => {
    const [checks, setChecks] = useState({
        uiLimit: false,
        logicWorking: false,
        testPassed: false,
        deployed: false,
    });

    const toggleCheck = (key) => {
        setChecks(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-between z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
            <div className="flex gap-6">
                {Object.entries(checks).map(([key, checked]) => (
                    <div
                        key={key}
                        className="flex items-center gap-2 cursor-pointer select-none text-sm font-medium hover:text-indigo-600 transition-colors"
                        onClick={() => toggleCheck(key)}
                    >
                        {checked ? (
                            <CheckSquare className="w-4 h-4 text-green-500" />
                        ) : (
                            <Square className="w-4 h-4 text-gray-300" />
                        )}
                        <span className={checked ? 'text-gray-900' : 'text-gray-500'}>
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </span>
                    </div>
                ))}
            </div>
            <div>
                <span className="text-xs text-gray-400 mr-4">
                    All checks required to proceed
                </span>
                <button
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${Object.values(checks).every(Boolean)
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                    disabled={!Object.values(checks).every(Boolean)}
                >
                    Confirm Completion
                </button>
            </div>
        </div>
    );
};

export default ProofFooter;
