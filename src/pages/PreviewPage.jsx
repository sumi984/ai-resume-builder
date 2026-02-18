import React, { useEffect } from 'react';
import LiveResumePreview from '../components/resume/LiveResumePreview';
import { Printer, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PreviewPage = () => {
    useEffect(() => {
        // Add print-specific styles dynamically or just rely on CSS
        document.title = "My Resume - Preview";
        return () => document.title = "AI Resume Builder";
    }, []);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Toolbar */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm print:hidden">
                <Link to="/builder" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Builder
                </Link>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all font-medium shadow-lg shadow-gray-200"
                >
                    <Printer className="w-4 h-4" />
                    Download PDF / Print
                </button>
            </div>

            {/* Preview Area */}
            <div className="flex-1 overflow-auto p-8 flex justify-center print:p-0 print:overflow-visible">
                <div className="bg-white shadow-xl print:shadow-none w-[210mm] min-h-[297mm] p-[20mm] print:w-full print:h-full print:p-0">
                    <LiveResumePreview />
                </div>
            </div>

            <style>{`
                @media print {
                    @page { margin: 0; }
                    body { -webkit-print-color-adjust: exact; }
                }
            `}</style>
        </div>
    );
};

export default PreviewPage;
