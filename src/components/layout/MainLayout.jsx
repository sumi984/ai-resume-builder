import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import TopBar from './TopBar';
import BuildPanel from './BuildPanel';
import ProofFooter from './ProofFooter';

const MainLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { stepId } = useParams(); // might need adjustment depending on how route is defined

    // Derive step info from path
    // Path format: /rb/01-problem -> step 1
    const getStepInfo = (pathname) => {
        if (pathname === '/rb/proof') return { current: 8, total: 8, isProof: true };
        const match = pathname.match(/\/rb\/(\d+)-/);
        if (match) return { current: parseInt(match[1]), total: 8, isProof: false };
        return { current: 1, total: 8, isProof: false };
    };

    const { current, total, isProof } = getStepInfo(location.pathname);
    const [status, setStatus] = useState('In Progress');
    const [hasArtifact, setHasArtifact] = useState(false);

    // Initial check for artifact
    useEffect(() => {
        const artifact = localStorage.getItem(`rb_step_${current}_artifact`);
        setHasArtifact(!!artifact);
    }, [current]);

    const handleArtifactSubmit = (link) => {
        localStorage.setItem(`rb_step_${current}_artifact`, link);
        setHasArtifact(true);
    };

    const handleNext = () => {
        if (current < 8) {
            const slugs = {
                1: 'problem', 2: 'market', 3: 'architecture', 4: 'hld',
                5: 'lld', 6: 'build', 7: 'test', 8: 'ship'
            };
            navigate(`/rb/0${current + 1}-${slugs[current + 1]}`);
        } else {
            navigate('/rb/proof');
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
            <TopBar
                projectName="AI Resume Builder"
                progress={{ current, total }}
                status={status}
            />

            <div className="flex flex-1 overflow-hidden h-[calc(100vh-64px)]">
                {/* Main Workspace - 70% */}
                <main className="flex-1 overflow-y-auto p-8 bg-slate-50 relative">
                    <div className="max-w-4xl mx-auto bg-white min-h-[500px] shadow-sm rounded-xl border border-gray-200 p-8">
                        <Outlet context={{ setStatus }} />
                    </div>
                </main>

                {/* Build Panel - 30% */}
                {/* Hide build panel on Proof page if desired, or keep it for consistency */}
                {!isProof && (
                    <BuildPanel
                        currentStep={current}
                        onArtifactSubmit={handleArtifactSubmit}
                        hasArtifact={hasArtifact}
                        onNext={handleNext}
                    />
                )}
            </div>

            {/* Proof Footer - Only on Proof Page */}
            {isProof && <ProofFooter />}
        </div>
    );
};

export default MainLayout;
