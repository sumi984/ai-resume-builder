import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, CheckCircle2 } from 'lucide-react';

const TopBar = ({ projectName, progress, status }) => {
    return (
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sticky top-0 z-10">
            <Link to="/" className="flex items-center gap-3 font-semibold text-gray-900 hover:text-indigo-600 transition-colors">
                <LayoutDashboard className="w-5 h-5 text-indigo-500" />
                <span>{projectName}</span>
            </Link>

            <div className="text-sm text-gray-500 font-medium">
                Step {progress.current} of {progress.total}
            </div>

            <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${status === 'Shipped' ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="text-sm font-medium text-gray-700">{status}</span>
            </div>
        </div>
    );
};

export default TopBar;
