import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import MNCLanding from './pages/mnc/MNCLanding';
import MNCHRDashboard from './pages/mnc/MNCHRDashboard';
import MNCCandidateDashboard from './pages/mnc/MNCCandidateDashboard';
import MNCHRLogin from './pages/mnc/MNCHRLogin';
import StartupLanding from './pages/startup/StartupLanding';
import StartupHRDashboard from './pages/startup/StartupHRDashboard';
import StartupCandidateDashboard from './pages/startup/StartupCandidateDashboard';
import StartupInvestorDashboard from './pages/startup/StartupInvestorDashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="bg-gradient-glow"></div>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/mnc" element={<MNCLanding />} />
          <Route path="/mnc/login-hr" element={<MNCHRLogin />} />
          <Route path="/mnc/hr-dashboard/*" element={<MNCHRDashboard />} />
          <Route path="/mnc/candidate/*" element={<MNCCandidateDashboard />} />

          <Route path="/startup" element={<StartupLanding />} />
          <Route path="/startup/hr/*" element={<StartupHRDashboard />} />
          <Route path="/startup/candidate/*" element={<StartupCandidateDashboard />} />
          <Route path="/startup/investor/*" element={<StartupInvestorDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
