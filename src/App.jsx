import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import BuilderPage from './pages/BuilderPage';
import PreviewPage from './pages/PreviewPage';
import MainLayout from './components/layout/MainLayout';
import StepPage from './pages/StepPage';
import ProofPage from './pages/ProofPage';

function App() {
  return (
    <ResumeProvider>
      <Router>
        <Routes>
          {/* Main Core App Routes */}
          <Route path="/" element={<LandingPage />} />

          <Route element={<AppLayout />}>
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/preview" element={<PreviewPage />} />
            <Route path="/proof" element={<ProofPage />} />
          </Route>

          {/* Legacy Build Track Routes (Keeping for reference) */}
          <Route path="/rb" element={<MainLayout />}>
            <Route path="01-problem" element={<StepPage />} />
            <Route path="02-market" element={<StepPage />} />
            <Route path="03-architecture" element={<StepPage />} />
            <Route path="04-hld" element={<StepPage />} />
            <Route path="05-lld" element={<StepPage />} />
            <Route path="06-build" element={<StepPage />} />
            <Route path="07-test" element={<StepPage />} />
            <Route path="08-ship" element={<StepPage />} />
            <Route path="proof" element={<ProofPage />} />
          </Route>
        </Routes>
      </Router>
    </ResumeProvider>
  );
}

export default App;
