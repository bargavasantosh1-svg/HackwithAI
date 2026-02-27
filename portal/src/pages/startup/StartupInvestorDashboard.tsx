import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { Rocket, Briefcase, BarChart3, TrendingUp, Handshake } from 'lucide-react';

export default function StartupInvestorDashboard() {
    const navItems = [
        { icon: <Briefcase size={20} />, label: 'Browse Startups', path: '/startup/investor' },
        { icon: <TrendingUp size={20} />, label: 'Growth Data', path: '/startup/investor/growth' },
        { icon: <BarChart3 size={20} />, label: 'AI Success Prediction', path: '/startup/investor/predictions' },
        { icon: <Handshake size={20} />, label: 'Investment Desk', path: '/startup/investor/decisions' },
    ];

    return (
        <DashboardLayout
            navItems={navItems}
            portalName="TechNexus Investors"
            userRole="Investor"
            logoIcon={<Rocket size={24} />}
            accentClass="startup"
        >
            <Routes>
                <Route path="/" element={<BrowseStartups />} />
                <Route path="/growth" element={<GrowthData />} />
                <Route path="/predictions" element={<AIPredictions />} />
                <Route path="/decisions" element={<Decisions />} />
            </Routes>
        </DashboardLayout>
    );
}

// Sub-components
function BrowseStartups() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Discover High-Growth Startups</h1>
                    <p className="page-subtitle">Scan profiles. We've done the due diligence with automated AI verification.</p>
                </div>
            </div>

            <div className="card-grid">
                <div className="glass-panel metric-card" style={{ gap: 8 }}>
                    <h2 className="text-white font-bold text-xl">TechNexus AI <span className="badge badge-accent ml-2">Seed Stage</span></h2>
                    <div className="flex gap-2 mb-4 mt-2">
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#fff' }}>Hiring Activity: High</span>
                        <span className="badge" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)' }}>AI SaaS</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-6 flex-1">Building predictive recruitment models for enterprises. High trajectory MoM growth.</p>
                    <div className="flex gap-3 mt-auto">
                        <button className="btn btn-accent text-sm" style={{ flex: 1 }}>Deep Dive</button>
                        <button className="btn btn-secondary text-sm">Save Profile</button>
                    </div>
                </div>

                <div className="glass-panel metric-card" style={{ gap: 8 }}>
                    <h2 className="text-white font-bold text-xl">HealthSphere <span className="badge badge-primary ml-2">Series A</span></h2>
                    <div className="flex gap-2 mb-4 mt-2">
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#fff' }}>Hiring Activity: Stable</span>
                        <span className="badge" style={{ background: 'rgba(56,189,248,0.1)', color: '#38bdf8' }}>HealthTech</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-6 flex-1">Telemedicine infrastructure using edge computing.</p>
                    <div className="flex gap-3 mt-auto">
                        <button className="btn btn-accent text-sm flex-1">Deep Dive</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function GrowthData() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Verified Growth Metrics : TechNexus AI</h1>
                    <p className="page-subtitle">Real-time data fetched from Plaid, Stripe, and internal HR systems.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="glass-panel p-6">
                    <div className="text-sm text-gray-400 mb-2">Monthly Recurring Revenue</div>
                    <div className="text-3xl font-bold text-white mb-2">$12,400</div>
                    <div className="text-sm font-semibold text-[var(--success)]">↑ 24% MoM</div>
                </div>
                <div className="glass-panel p-6">
                    <div className="text-sm text-gray-400 mb-2">Active Users</div>
                    <div className="text-3xl font-bold text-white mb-2">4,592</div>
                    <div className="text-sm font-semibold text-[var(--success)]">↑ 12% MoM</div>
                </div>
                <div className="glass-panel p-6">
                    <div className="text-sm text-gray-400 mb-2">Burn Rate</div>
                    <div className="text-3xl font-bold text-white mb-2">$8,200</div>
                    <div className="text-sm text-gray-500">per month</div>
                </div>
                <div className="glass-panel p-6">
                    <div className="text-sm text-gray-400 mb-2">Talent Quality Index</div>
                    <div className="text-3xl font-bold text-white mb-2">94%</div>
                    <div className="text-sm font-semibold text-[var(--accent)]">Top 1% of founders</div>
                </div>
            </div>
        </div>
    );
}

function AIPredictions() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">AI Success Prediction</h1>
                    <p className="page-subtitle">Our proprietary AI model evaluates market size, team velocity, and MoM growth to predict success.</p>
                </div>
            </div>

            <div className="glass-panel border border-[var(--warning)] shadow-[0_0_20px_rgba(245,158,11,0.1)] mb-8 p-10">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-white mb-4">TechNexus AI</h2>
                        <div className="flex gap-4 mb-8">
                            <span className="badge badge-warning text-sm" style={{ padding: '8px 16px' }}>Strong Buy Recommendation</span>
                            <span className="badge text-sm" style={{ background: 'rgba(255,255,255,0.05)', color: '#fff', padding: '8px 16px' }}>Seed Capital: $500K</span>
                        </div>

                        <p className="text-gray-300 mb-6 text-lg leading-relaxed border-l-4 border-gray-700 pl-6 py-2">
                            Based on the founder's 96% AI selection probability, a 24% MoM growth rate, and a highly scalable SaaS architecture, our model predicts a <strong>88% probability of achieving a Series A raise</strong> within 18 months, leading to a 4x-10x valuation multiple.
                        </p>
                    </div>

                    <div className="w-64 h-64 rounded-full border-[16px] border-[var(--neutral-border)] border-l-[var(--warning)] border-t-[var(--warning)] flex items-center justify-center relative">
                        <div className="text-center">
                            <div className="text-5xl font-black text-white">88%</div>
                            <div className="text-sm font-bold text-[var(--warning)] mt-2 tracking-widest uppercase">Success Predict.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Decisions() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Investment Desk</h1>
                    <p className="page-subtitle">Make your move. Finalize term sheets securely.</p>
                </div>
            </div>

            <div className="glass-panel bg-[rgba(245,158,11,0.05)] border-[var(--warning)]" style={{ maxWidth: 800 }}>
                <h2 className="text-2xl font-bold text-white mb-6">Propose Investment : TechNexus AI</h2>

                <div className="grid grid-cols-2 gap-6 mb-6">
                    <div className="input-group">
                        <label className="input-label">Investment Amount ($)</label>
                        <input type="number" className="input-field" placeholder="e.g. 500000" />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Desired Equity (%)</label>
                        <input type="number" step="0.1" className="input-field" placeholder="e.g. 10" />
                    </div>
                </div>

                <div className="input-group mb-8">
                    <label className="input-label">Key Terms / Conditions</label>
                    <textarea className="input-field" placeholder="Board seat required, pro-rata rights..." style={{ minHeight: 120 }}></textarea>
                </div>

                <div className="flex gap-4">
                    <button className="btn" style={{ background: 'var(--warning)', color: '#fff', flex: 1, padding: '16px 0', fontSize: '1.1rem' }}>Submit Term Sheet</button>
                    <button className="btn btn-secondary" style={{ padding: '16px 32px' }}>Request Meeting</button>
                </div>
            </div>
        </div>
    );
}
