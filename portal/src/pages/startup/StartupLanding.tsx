import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, GraduationCap, ArrowLeft, Rocket, Briefcase } from 'lucide-react';

export default function StartupLanding() {
    return (
        <div className="landing-container animate-fade-in">
            <Link to="/" className="btn btn-secondary" style={{ position: 'absolute', top: 32, left: 32 }}>
                <ArrowLeft size={18} /> Back to Gateway
            </Link>

            <div className="landing-hero delay-1" style={{ marginBottom: 40, maxWidth: 600 }}>
                <div className="portal-icon-wrapper mx-auto" style={{ background: 'rgba(236, 72, 153, 0.1)', color: 'var(--accent)', margin: '0 auto 24px', width: 64, height: 64 }}>
                    <Rocket size={32} />
                </div>
                <h1 className="landing-title" style={{ fontSize: '3rem', marginBottom: 16 }}>
                    Startup <span className="text-gradient-accent">Ecosystem</span>
                </h1>
                <p className="landing-subtitle">
                    Agile scaling, transparency, and top-tier talent. Connect all stakeholders in one platform.
                </p>
            </div>

            <div className="portal-cards" style={{ maxWidth: 1000, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <Link to="/startup/hr" style={{ textDecoration: 'none' }}>
                    <motion.div whileHover={{ y: -8 }} className="glass-panel portal-card startup delay-2 p-8 text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div className="portal-icon-wrapper" style={{ marginBottom: 20 }}>
                            <Users size={28} />
                        </div>
                        <h2 className="portal-card-title text-center text-xl">CEO / HR</h2>
                        <p className="portal-card-desc text-center text-sm">
                            Post roles, conduct AI interviews, and view startup growth analytics.
                        </p>
                        <div className="btn btn-accent" style={{ width: '100%' }}>Login as Founder</div>
                    </motion.div>
                </Link>

                <Link to="/startup/candidate" style={{ textDecoration: 'none' }}>
                    <motion.div whileHover={{ y: -8 }} className="glass-panel portal-card startup delay-3 p-8 text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div className="portal-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', marginBottom: 20 }}>
                            <GraduationCap size={28} />
                        </div>
                        <h2 className="portal-card-title text-center text-xl">Candidates</h2>
                        <p className="portal-card-desc text-center text-sm">
                            Apply to startups, view AI selection probability, and verify growth models.
                        </p>
                        <div className="btn" style={{ background: 'var(--success)', color: '#fff', width: '100%' }}>Login as Candidate</div>
                    </motion.div>
                </Link>

                <Link to="/startup/investor" style={{ textDecoration: 'none' }}>
                    <motion.div whileHover={{ y: -8 }} className="glass-panel portal-card startup delay-[0.4s] p-8 text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div className="portal-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', marginBottom: 20 }}>
                            <Briefcase size={28} />
                        </div>
                        <h2 className="portal-card-title text-center text-xl">Investors</h2>
                        <p className="portal-card-desc text-center text-sm">
                            Analyse AI success predictions and real-time startup growth data.
                        </p>
                        <div className="btn" style={{ background: 'var(--warning)', color: '#fff', width: '100%' }}>Login as Investor</div>
                    </motion.div>
                </Link>
            </div>
        </div>
    );
}
