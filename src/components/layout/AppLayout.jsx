import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { FileText, PenTool, Eye, CheckCircle } from 'lucide-react';

const AppLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-50">
                {/* Brand */}
                <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                        <FileText className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-gray-900 text-lg tracking-tight">AI Resume Builder</span>
                </Link>

                {/* Navigation */}
                <nav className="flex items-center gap-1 bg-gray-50/50 p-1 rounded-xl">
                    <NavItem to="/builder" icon={<PenTool className="w-4 h-4" />}>Builder</NavItem>
                    <NavItem to="/preview" icon={<Eye className="w-4 h-4" />}>Preview</NavItem>
                    <NavItem to="/proof" icon={<CheckCircle className="w-4 h-4" />}>Proof</NavItem>
                </nav>

                {/* Actions */}
                <div className="w-32 flex justify-end">
                    {/* Placeholder for future auth/profile */}
                </div>
            </header>

            <main className="flex-1 pt-16">
                <Outlet />
            </main>
        </div>
    );
};

const NavItem = ({ to, icon, children }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/50'
            }`
        }
    >
        {icon}
        {children}
    </NavLink>
);

export default AppLayout;
