import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { Rocket, Briefcase, FileText, BarChart, GraduationCap, Calendar } from 'lucide-react';

export default function StartupCandidateDashboard() {
    const navItems = [
        { icon: <Briefcase size={20} />, label: 'Browse Startups', path: '/startup/candidate' },
        { icon: <FileText size={20} />, label: 'Exams & Scores', path: '/startup/candidate/exams' },
        { icon: <BarChart size={20} />, label: 'AI Selection Status', path: '/startup/candidate/status' },
        { icon: <TrendingUp size={20} />, label: 'Company Growth', path: '/startup/candidate/growth' },
    ];

    return (
        <DashboardLayout
            navItems={navItems}
            portalName="TechNexus Startups"
            userRole="Candidate"
            logoIcon={<Rocket size={24} />}
            accentClass="startup"
        >
            <Routes>
                <Route path="/" element={<BrowseStartups />} />
                <Route path="/exams" element={<Exams />} />
                <Route path="/status" element={<AIStatus />} />
                <Route path="/growth" element={<CompanyGrowth />} />
            </Routes>
        </DashboardLayout>
    );
}

import { TrendingUp } from 'lucide-react';

// Sub-components
function BrowseStartups() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Agile Startup Roles</h1>
                    <p className="page-subtitle">Apply to high-growth startups and view their verified metrics before joining.</p>
                </div>
            </div>

            <div className="card-grid">
                <div className="glass-panel metric-card" style={{ gap: 8 }}>
                    <h2 className="text-white font-bold text-xl">Founding Engineer <span className="badge badge-accent ml-2 text-xs">Hot</span></h2>
                    <div className="flex gap-2 mb-4 mt-2">
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#fff' }}>Company: TechNexus AI</span>
                        <span className="badge" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)' }}>0.5% - 1.5% Equity</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-6 flex-1">Build core infrastructure from day 1. Analyze our growth metrics before applying.</p>
                    <div className="flex gap-3 mt-auto">
                        <button className="btn text-sm" style={{ background: 'var(--success)', color: '#fff', flex: 1 }}>Apply Role</button>
                        <button className="btn btn-secondary text-sm">View Metrics</button>
                    </div>
                </div>

                <div className="glass-panel metric-card" style={{ gap: 8, opacity: 0.7 }}>
                    <h2 className="text-gray-300 font-bold text-xl">Product Manager</h2>
                    <div className="flex gap-2 mb-4 mt-2">
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#fff' }}>Company: HealthSphere</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-6 flex-1">Lead product strategy for a Series A healthcare startup.</p>
                    <button className="btn btn-secondary text-sm mt-auto">View Metrics</button>
                </div>
            </div>
        </div>
    );
}

function Exams() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Take Agile Exam</h1>
                    <p className="page-subtitle">Startups move fast. Complete the exam and get your score instantly.</p>
                </div>
            </div>

            <div className="glass-panel border-l-4 border-l-[var(--success)]" style={{ marginBottom: 24, padding: 32 }}>
                <h3 className="text-white font-bold text-2xl mb-2">Founding Engineer Test</h3>
                <p className="text-gray-400 text-sm mb-6">Duration: 30 minutes | Type: System Design & Speed Round</p>

                <div className="bg-black/40 p-6 rounded-lg mb-8">
                    <p className="text-gray-300 font-mono text-sm leading-relaxed">
            // Question 1: How would you scale a real-time websocket server to 1M concurrent connections? <br />
            // Expected Format: Markdown architecture...
                    </p>
                </div>

                <button className="btn" style={{ background: 'var(--success)', color: '#fff' }}>Begin Assessment</button>
            </div>

            <div className="glass-panel opacity-60">
                <h3 className="text-gray-300 font-bold">Growth Marketer MCQ</h3>
                <p className="text-sm text-gray-500 mt-1">Status: Completed | AI Score: <strong>81/100</strong> instantly rated</p>
            </div>
        </div>
    );
}

function AIStatus() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">AI Selection Probability</h1>
                    <p className="page-subtitle">Based on your dynamic score and startup culture-fit analysis.</p>
                </div>
            </div>

            <div className="glass-panel border border-[var(--accent)] shadow-[0_0_20px_rgba(236,72,153,0.1)] mb-8">
                <div className="flex flex-col md:flex-row gap-8 justify-between items-center">
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-white mb-2">Founding Engineer @ TechNexus AI</h2>
                        <div className="badge badge-accent mb-4" style={{ fontSize: '1rem', padding: '6px 12px' }}>High Probability</div>

                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Your test score of 94/100 combined with a strong Github profile yields a <strong>96% AI selection probability</strong>. The founder has been notified and you are on the shortlist!
                        </p>

                        <div className="bg-[rgba(236,72,153,0.05)] p-4 rounded-xl border border-[rgba(236,72,153,0.2)]">
                            <h3 className="text-white font-semibold flex items-center gap-2 mb-2"><Calendar size={18} className="text-[var(--accent)]" /> Virtual Interview Scheduled</h3>
                            <p className="text-gray-400 text-sm mb-1">Date: <strong>Tomorrow, 2:00 PM</strong></p>
                            <p className="text-gray-400 text-sm">Meeting Link: <a href="#" className="underline text-[var(--accent)]">meet.google.com/abc-xyz</a></p>
                        </div>
                    </div>
                    <div className="w-56 h-56 rounded-full border-[12px] border-[var(--neutral-border)] border-r-[var(--accent)] border-t-[var(--accent)] flex items-center justify-center relative">
                        <div className="text-center">
                            <div className="text-4xl font-black text-white">96%</div>
                            <div className="text-sm font-bold text-[var(--accent)] mt-1 ml-1 rounded">Startup Fit</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function CompanyGrowth() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Verify Company Metrics</h1>
                    <p className="page-subtitle">Know exactly what you are joining. Transparent growth data before you accept.</p>
                </div>
            </div>

            <div className="glass-panel border-l-4 border-l-[var(--success)] p-8">
                <h2 className="text-white font-bold text-2xl mb-2 flex items-center gap-3">
                    TechNexus AI <span className="badge badge-success text-xs bg-green-900/40 border-[var(--success)]">Verified Data</span>
                </h2>
                <p className="text-gray-400 mb-8 border-b border-gray-800 pb-4">Seed Stage • 4 Employees • AI SaaS</p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                        <div className="text-sm text-gray-500 mb-1">Monthly Recurring Revenue</div>
                        <div className="text-2xl font-bold text-white">$12,400</div>
                        <div className="text-xs text-[var(--success)] mt-1">↑ 24% MoM</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500 mb-1">Active Users</div>
                        <div className="text-2xl font-bold text-white">4,592</div>
                        <div className="text-xs text-[var(--success)] mt-1">↑ 12% MoM</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500 mb-1">Burn Rate</div>
                        <div className="text-2xl font-bold text-gray-300">$8,200/mo</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500 mb-1">Runway</div>
                        <div className="text-2xl font-bold text-gray-300">14 months</div>
                    </div>
                </div>

                <div className="mt-8 p-6 bg-black/30 rounded-lg">
                    <p className="text-gray-400 italic font-medium">"This shows strong product-market fit and healthy runway, making it a safe and highly lucrative bet for equity-heavy compensation." - <span className="text-[var(--primary)] font-bold text-xs ml-1 bg-indigo-500/10 px-2 py-1 rounded">AI Financial Analyst</span></p>
                </div>
            </div>
        </div>
    );
}
