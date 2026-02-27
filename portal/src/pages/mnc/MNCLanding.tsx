import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, GraduationCap, ArrowLeft, Building2 } from 'lucide-react';

export default function MNCLanding() {
    return (
        <div className="landing-container animate-fade-in">
            <Link to="/" className="btn btn-secondary" style={{ position: 'absolute', top: 32, left: 32 }}>
                <ArrowLeft size={18} /> Back to Gateway
            </Link>

            <div className="landing-hero delay-1" style={{ marginBottom: 40 }}>
                <div className="portal-icon-wrapper mx-auto" style={{ margin: '0 auto 24px', width: 64, height: 64 }}>
                    <Building2 size={32} />
                </div>
                <h1 className="landing-title" style={{ fontSize: '3rem', marginBottom: 16 }}>
                    MNC <span className="text-gradient">Portal</span>
                </h1>
                <p className="landing-subtitle">
                    Select your role to continue securely.
                </p>
            </div>

            <div className="portal-cards" style={{ maxWidth: 800 }}>
                <Link to="/mnc/login-hr" style={{ textDecoration: 'none' }}>
                    <motion.div whileHover={{ y: -8 }} className="glass-panel portal-card delay-2 p-8 text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div className="portal-icon-wrapper" style={{ marginBottom: 20 }}>
                            <Users size={28} />
                        </div>
                        <h2 className="portal-card-title text-center">HR & Recruiters</h2>
                        <p className="portal-card-desc text-center">
                            Create vacancies, evaluate AI test scores, and schedule interviews.
                        </p>
                        <div className="btn btn-primary" style={{ width: '100%', display: 'inline-flex', justifyContent: 'center' }}>Login as HR</div>
                    </motion.div>
                </Link>

                <Link to="/mnc/candidate" style={{ textDecoration: 'none' }}>
                    <motion.div whileHover={{ y: -8 }} className="glass-panel portal-card delay-3 p-8 text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div className="portal-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', marginBottom: 20 }}>
                            <GraduationCap size={28} />
                        </div>
                        <h2 className="portal-card-title text-center">Candidates</h2>
                        <p className="portal-card-desc text-center">
                            Take AI assessments, view prediction status, and get hired.
                        </p>
                        <div className="btn" style={{ background: 'var(--success)', color: '#fff', width: '100%' }}>Login as Candidate</div>
                    </motion.div>
                </Link>
            </div>
        </div>
    );
}
