import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { Building2, PlusCircle, PenTool, CheckCircle, Calendar, FileText } from 'lucide-react';

export default function MNCCandidateDashboard() {
    const navItems = [
        { icon: <PlusCircle size={20} />, label: 'Browse Vacancies', path: '/mnc/candidate' },
        { icon: <PenTool size={20} />, label: 'My Assessments', path: '/mnc/candidate/assessments' },
        { icon: <CheckCircle size={20} />, label: 'AI Prediction Status', path: '/mnc/candidate/status' },
    ];

    return (
        <DashboardLayout
            navItems={navItems}
            portalName="MNC Careers"
            userRole="Candidate"
            logoIcon={<Building2 size={24} />}
            accentClass="mnc"
        >
            <Routes>
                <Route path="/" element={<BrowseVacancies />} />
                <Route path="/assessments" element={<Assessments />} />
                <Route path="/status" element={<AIStatus />} />
            </Routes>
        </DashboardLayout>
    );
}

// Sub-components
function BrowseVacancies() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Available Roles</h1>
                    <p className="page-subtitle">Find roles that match your skills. Quick AI resume scan included.</p>
                </div>
            </div>

            <div className="card-grid">
                <div className="glass-panel metric-card" style={{ gap: 8 }}>
                    <h2 className="text-white font-bold text-xl">Senior Software Engineer</h2>
                    <div className="flex gap-2 mb-4 mt-2">
                        <span className="badge badge-success">Engineering</span>
                        <span className="badge badge-warning">CGPA 7.5+</span>
                        <span className="badge badge-primary">3+ Yrs Exp</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-6">Develop and maintain scalable enterprise applications. Required skills: React, Node.js, Python.</p>
                    <button className="btn btn-primary" style={{ marginTop: 'auto' }}>Apply & Start AI Test</button>
                </div>

                <div className="glass-panel metric-card" style={{ gap: 8 }}>
                    <h2 className="text-white font-bold text-xl">Marketing Manager</h2>
                    <div className="flex gap-2 mb-4 mt-2">
                        <span className="badge badge-success">Sales</span>
                        <span className="badge badge-warning">CGPA 6.0+</span>
                        <span className="badge badge-primary">5+ Yrs Exp</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-6">Lead marketing initiatives and campaigns for enterprise products.</p>
                    <button className="btn btn-secondary" style={{ marginTop: 'auto' }}>Apply & Start AI Test</button>
                </div>
            </div>
        </div>
    );
}

function Assessments() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Online Tests</h1>
                    <p className="page-subtitle">Complete your pending assessments. Get scores instantly.</p>
                </div>
            </div>

            <div className="glass-panel border-l-4 border-l-[var(--primary)]" style={{ marginBottom: 24 }}>
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-white font-bold text-lg">Senior Software Engineer AI Test</h3>
                        <p className="text-gray-400 text-sm mt-1">Status: <span className="text-white">Active</span> | Duration: 45 min</p>
                    </div>
                    <button className="btn btn-primary">Attend Online Test</button>
                </div>
            </div>

            <div className="glass-panel opacity-60">
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-white font-bold text-lg text-gray-300">Data Analyst Aptitude</h3>
                        <p className="text-gray-400 text-sm mt-1">Status: Completed | Score: <strong>88/100</strong> instantly rated by AI</p>
                    </div>
                    <div className="badge badge-success">Passed</div>
                </div>
            </div>
        </div>
    );
}

function AIStatus() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Prediction & Interview Status</h1>
                    <p className="page-subtitle">Track your application pipeline powered by transparent AI predictions.</p>
                </div>
            </div>

            <div className="glass-panel border border-[var(--success)] shadow-[0_0_20px_rgba(16,185,129,0.1)] mb-8">
                <div className="flex flex-col md:flex-row gap-8 justify-between">
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-white mb-2">Senior Software Engineer</h2>
                        <div className="badge badge-success mb-4" style={{ fontSize: '1rem', padding: '6px 12px' }}>Selected</div>

                        <p className="text-gray-300 mb-6 border-l-2 border-gray-700 pl-4 py-1 leading-relaxed">
                            Based on your score of 88/100 and resume match, our predictive AI model indicates a <strong>92% probability</strong> of long-term success. You have been officially shortlisted!
                        </p>

                        <div className="bg-black/30 p-4 rounded-xl border border-gray-800">
                            <h3 className="text-white font-semibold flex items-center gap-2 mb-2"><Calendar size={18} className="text-green-400" /> Offline Interview Scheduled</h3>
                            <p className="text-gray-400 text-sm mb-1">Date: <strong>October 12th, 2024</strong></p>
                            <p className="text-gray-400 text-sm mb-1">Time: <strong>10:30 AM EST</strong></p>
                            <p className="text-gray-400 text-sm">Location: Offline HQ - Room B</p>
                        </div>
                    </div>
                    <div className="w-48 h-48 rounded-full border-8 border-[var(--neutral-border)] border-t-[var(--success)] flex items-center justify-center relative">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white">92%</div>
                            <div className="text-xs text-gray-400">AI Match</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="glass-panel border-l-4 border-l-[var(--warning)] opacity-80 mb-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-white font-bold">Marketing Analyst</h3>
                        <p className="text-sm text-gray-400">Score: 74/100 | AI Match: 65%</p>
                    </div>
                    <div className="badge badge-warning">Waitlisted</div>
                </div>
            </div>

            <div className="glass-panel border-l-4 border-l-[var(--danger)] opacity-60">
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-gray-300 font-bold">Data Analyst</h3>
                        <p className="text-sm text-gray-500">Score: 45/100 | AI Match: 21%</p>
                    </div>
                    <div className="badge badge-danger">Not Selected</div>
                </div>
            </div>

        </div>
    );
}
