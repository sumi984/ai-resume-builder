import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import StepPage from './pages/StepPage';
import ProofPage from './pages/ProofPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/rb/01-problem" replace />} />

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
  );
}

export default App;
