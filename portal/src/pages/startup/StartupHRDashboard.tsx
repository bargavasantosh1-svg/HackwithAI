import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { Rocket, PlusCircle, Users, BarChart3, TrendingUp, Presentation } from 'lucide-react';

export default function StartupHRDashboard() {
    const navItems = [
        { icon: <PlusCircle size={20} />, label: 'Post Roles', path: '/startup/hr' },
        { icon: <Users size={20} />, label: 'Applications & AI', path: '/startup/hr/applications' },
        { icon: <Presentation size={20} />, label: 'Interviews & Tests', path: '/startup/hr/interviews' },
        { icon: <TrendingUp size={20} />, label: 'Growth Analytics', path: '/startup/hr/analytics' },
        { icon: <BarChart3 size={20} />, label: 'Investor Interests', path: '/startup/hr/investors' },
    ];

    return (
        <DashboardLayout
            navItems={navItems}
            portalName="TechNexus Startup"
            userRole="Founder/HR"
            logoIcon={<Rocket size={24} />}
            accentClass="startup"
        >
            <Routes>
                <Route path="/" element={<PostRoles />} />
                <Route path="/applications" element={<Applications />} />
                <Route path="/interviews" element={<Interviews />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/investors" element={<Investors />} />
            </Routes>
        </DashboardLayout>
    );
}

// Sub-components
function PostRoles() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Post Agile Roles</h1>
                    <p className="page-subtitle">Find dynamic talent ready to scale with your vision.</p>
                </div>
            </div>

            <div className="glass-panel" style={{ maxWidth: 800 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                    <div className="input-group">
                        <label className="input-label">Job Title</label>
                        <input type="text" className="input-field" placeholder="e.g. Founding Engineer" />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Equity Range (%)</label>
                        <input type="text" className="input-field" placeholder="e.g. 0.5% - 1.5%" />
                    </div>
                </div>

                <div className="input-group" style={{ marginTop: 16 }}>
                    <label className="input-label">Core Responsibilities</label>
                    <textarea className="input-field" placeholder="Describe the agile nature of this role..." style={{ minHeight: 120 }}></textarea>
                </div>

                <div className="input-group">
                    <label className="input-label">Required Tech Stack (Comma separated)</label>
                    <input type="text" className="input-field" placeholder="Next.js, Tailwind, Postgres" />
                </div>

                <button className="btn btn-accent mt-8 w-full md:w-auto">Publish Startup Role</button>
            </div>
        </div>
    );
}

function Applications() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Applications & AI Predictions</h1>
                    <p className="page-subtitle">Identify candidates with the highest probability to succeed in a startup environment.</p>
                </div>
            </div>

            <div className="table-container border-t-2 border-t-[var(--accent)]">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Candidate</th>
                            <th>Role</th>
                            <th>Assessment</th>
                            <th>Startup Fit (AI)</th>
                            <th>Decision</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Sarah Connor</td>
                            <td>Founding Engineer</td>
                            <td><strong>94/100</strong></td>
                            <td><span className="badge badge-accent">Exceptional (96%)</span></td>
                            <td><button className="btn btn-accent text-sm" style={{ padding: '6px 12px' }}>Shortlist</button></td>
                        </tr>
                        <tr>
                            <td>Mark Evans</td>
                            <td>Growth Marketer</td>
                            <td><strong>81/100</strong></td>
                            <td><span className="badge badge-success">Strong Fit (82%)</span></td>
                            <td><button className="btn text-sm" style={{ padding: '6px 12px', background: 'var(--success)', color: '#fff' }}>Shortlist</button></td>
                        </tr>
                        <tr>
                            <td>Emily Chen</td>
                            <td>Product Manager</td>
                            <td><strong>68/100</strong></td>
                            <td><span className="badge badge-warning">Moderate (60%)</span></td>
                            <td><button className="btn text-sm" style={{ padding: '6px 12px', border: '1px solid #3f3f46', color: '#a1a1aa' }}>Review</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function Interviews() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Conduct Fast Interviews</h1>
                    <p className="page-subtitle">Agile interview scheduling and ad-hoc testing.</p>
                </div>
            </div>

            <div className="glass-panel" style={{ maxWidth: 600 }}>
                <h3 className="text-white font-bold mb-4 flex justify-between items-center">
                    Schedule for Sarah Connor <span className="badge badge-accent">Founding Engineer</span>
                </h3>
                <div className="input-group">
                    <label className="input-label">Date</label>
                    <input type="date" className="input-field" />
                </div>
                <div className="input-group">
                    <label className="input-label">Time</label>
                    <input type="time" className="input-field" />
                </div>
                <div className="input-group">
                    <label className="input-label">Meeting Link</label>
                    <input type="url" className="input-field" placeholder="e.g. Google Meet or Zoom link" />
                </div>

                <button className="btn btn-accent mt-6 w-full">Schedule & Send Timing</button>
            </div>
        </div>
    );
}

function Analytics() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Founder View: Growth Analytics</h1>
                    <p className="page-subtitle">Track your startup metrics over time. Essential for scaling and hiring context.</p>
                </div>
            </div>

            <div className="card-grid">
                <div className="glass-panel metric-card border-l-4 border-l-[var(--accent)]">
                    <div className="metric-header">Monthly Recurring Revenue (MRR)</div>
                    <div className="metric-value text-[var(--accent)]">$12,400</div>
                    <p className="text-green-400 mt-2 text-sm">↑ 24% from last month</p>
                </div>
                <div className="glass-panel metric-card">
                    <div className="metric-header">Active Users</div>
                    <div className="metric-value">4,592</div>
                    <p className="text-green-400 mt-2 text-sm">↑ 12% from last month</p>
                </div>
                <div className="glass-panel metric-card">
                    <div className="metric-header">Burn Rate</div>
                    <div className="metric-value">$8,200 <span className="text-sm font-normal text-gray-500">/mo</span></div>
                    <p className="text-yellow-400 mt-2 text-sm">Runway: 14 months</p>
                </div>
            </div>

            <div className="glass-panel text-center p-12 mt-8">
                <TrendingUp size={48} className="text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-300">Revenue Chart Module</h3>
                <p className="text-gray-500 mt-2">Interactive D3.js chart showing exponential YoY growth.</p>
            </div>
        </div>
    );
}

function Investors() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Investor Interest Data</h1>
                    <p className="page-subtitle">See which funds and angels are viewing your AI prediction numbers and growth metrics.</p>
                </div>
            </div>

            <div className="table-container border border-[var(--glass-border)]">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Investor / Firm</th>
                            <th>Investment Thesis</th>
                            <th>Data Views</th>
                            <th>AI Fit Match</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Sequoia Capital Partner</strong></td>
                            <td>AI / SaaS Stage A</td>
                            <td>4 Views this week</td>
                            <td><span className="badge badge-accent">94% Match</span></td>
                            <td><span className="text-green-400">Meeting Requested</span></td>
                        </tr>
                        <tr>
                            <td><strong>Y Combinator Alum Angel</strong></td>
                            <td>Early Stage PLG</td>
                            <td>12 Views all time</td>
                            <td><span className="badge badge-success">88% Match</span></td>
                            <td><span className="text-gray-400">Watching</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
