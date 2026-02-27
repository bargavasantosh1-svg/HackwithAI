import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { Building2, PlusCircle, Users, ClipboardList, Calendar } from 'lucide-react';

export default function MNCHRDashboard() {
    const navItems = [
        { icon: <PlusCircle size={20} />, label: 'Create Vacancy', path: '/mnc/hr-dashboard' },
        { icon: <ClipboardList size={20} />, label: 'AI Assessments', path: '/mnc/hr-dashboard/assessments' },
        { icon: <Users size={20} />, label: 'Candidates & AI Scores', path: '/mnc/hr-dashboard/candidates' },
        { icon: <Calendar size={20} />, label: 'Interviews', path: '/mnc/hr-dashboard/interviews' },
    ];

    return (
        <DashboardLayout
            navItems={navItems}
            portalName="MNC Enterprise"
            userRole="HR"
            logoIcon={<Building2 size={24} />}
            accentClass="mnc"
        >
            <Routes>
                <Route path="/" element={<CreateVacancy />} />
                <Route path="/assessments" element={<AIAssessments />} />
                <Route path="/candidates" element={<Candidates />} />
                <Route path="/interviews" element={<Interviews />} />
            </Routes>
        </DashboardLayout>
    );
}

// Sub-components
function CreateVacancy() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Create Job Vacancy</h1>
                    <p className="page-subtitle">Publish new roles and define strict MNC eligibility metrics.</p>
                </div>
            </div>

            <div className="glass-panel" style={{ maxWidth: 800 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                    <div className="input-group">
                        <label className="input-label">Job Title</label>
                        <input type="text" className="input-field" placeholder="e.g. Senior Software Engineer" />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Department</label>
                        <input type="text" className="input-field" placeholder="Engineering, Sales, etc." />
                    </div>
                </div>

                <div className="input-group" style={{ marginTop: 16 }}>
                    <label className="input-label">Eligibility: Minimum CGPA</label>
                    <input type="number" step="0.1" className="input-field" placeholder="e.g. 7.5" />
                </div>

                <div className="input-group">
                    <label className="input-label">Eligibility: Years of Experience</label>
                    <input type="number" className="input-field" placeholder="e.g. 3" />
                </div>

                <div className="input-group">
                    <label className="input-label">Required Skills (Comma separated)</label>
                    <input type="text" className="input-field" placeholder="React, Node.js, Python" />
                </div>

                <button className="btn btn-primary mt-8">Publish Vacancy & Proceed to Test Creation</button>
            </div>
        </div>
    );
}

function AIAssessments() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Create AI Assessment</h1>
                    <p className="page-subtitle">Let our AI generate MCQs, Aptitude, or Coding rounds directly based on Job Skills.</p>
                </div>
                <button className="btn btn-primary"><PlusCircle size={18} /> New AI Assessment</button>
            </div>

            <div className="card-grid">
                <div className="glass-panel metric-card">
                    <div className="metric-header">
                        Software Engineer Assessment
                        <div className="badge badge-success">Active</div>
                    </div>
                    <p className="text-gray-400 mt-2 text-sm">3 Sections: Aptitude, Data Structures, System Design (AI Generated)</p>
                    <button className="btn btn-secondary mt-4">View Test Logic</button>
                </div>
                <div className="glass-panel metric-card">
                    <div className="metric-header">
                        Marketing Manager MCQ
                        <div className="badge badge-warning">Draft</div>
                    </div>
                    <p className="text-gray-400 mt-2 text-sm">1 Section: Behavioral & Strategy (AI Generated)</p>
                    <button className="btn btn-primary mt-4">Generate Test</button>
                </div>
            </div>
        </div>
    );
}

function Candidates() {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Candidate Pipeline & AI Scores</h1>
                    <p className="page-subtitle">Review test results, AI selection prediction, and shortlist candidates.</p>
                </div>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Candidate Name</th>
                            <th>Applied Role</th>
                            <th>Score</th>
                            <th>AI Prediction</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>John Doe</td>
                            <td>Senior Software Eng</td>
                            <td><strong>88/100</strong></td>
                            <td><span className="badge badge-success">Selected (92%)</span></td>
                            <td><button className="btn" style={{ padding: '6px 16px', border: '1px solid var(--primary)', color: 'var(--primary)' }}>Shortlist</button></td>
                        </tr>
                        <tr>
                            <td>Alice Smith</td>
                            <td>Senior Software Eng</td>
                            <td><strong>74/100</strong></td>
                            <td><span className="badge badge-warning">Waitlisted (65%)</span></td>
                            <td><button className="btn" style={{ padding: '6px 16px', border: '1px solid var(--neutral-border)', color: '#a1a1aa' }}>Review</button></td>
                        </tr>
                        <tr>
                            <td>Bob Johnson</td>
                            <td>Marketing Manager</td>
                            <td><strong>45/100</strong></td>
                            <td><span className="badge badge-danger">Not Selected (21%)</span></td>
                            <td><button className="btn" style={{ padding: '6px 16px', border: '1px solid var(--neutral-border)', color: '#a1a1aa' }}>Reject</button></td>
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
                    <h1 className="page-title">Schedule Interviews</h1>
                    <p className="page-subtitle">Schedule offline interviews and automate timing emails for shortlisted candidates.</p>
                </div>
            </div>

            <div className="glass-panel" style={{ maxWidth: 600 }}>
                <h3 className="text-white font-bold mb-4">Schedule for: John Doe</h3>
                <div className="input-group">
                    <label className="input-label">Date</label>
                    <input type="date" className="input-field" />
                </div>
                <div className="input-group">
                    <label className="input-label">Time</label>
                    <input type="time" className="input-field" />
                </div>
                <div className="input-group">
                    <label className="input-label">Interview Type / Location</label>
                    <input type="text" className="input-field" placeholder="e.g. Offline HQ - Room B" defaultValue="Offline HQ - Room B" />
                </div>

                <button className="btn btn-primary mt-6 w-full">Schedule & Send Timing</button>
            </div>
        </div>
    );
}
