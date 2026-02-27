import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Rocket, ArrowRight } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="landing-container animate-fade-in">
            <div className="landing-hero delay-1">
                <div className="badge badge-primary mb-6">Next-Gen Recruitment Platform</div>
                <h1 className="landing-title">
                    AI-Powered Hiring <br />
                    <span className="text-gradient">for the Modern Era</span>
                </h1>
                <p className="landing-subtitle">
                    Select your portal to experience lightning-fast recruiting, automated skills
                    assessments, and predictive AI insights for hiring success.
                </p>
            </div>

            <div className="portal-cards">
                <Link to="/mnc" style={{ textDecoration: 'none' }}>
                    <motion.div whileHover={{ y: -8 }} className="glass-panel portal-card delay-2">
                        <div className="portal-icon-wrapper">
                            <Building2 size={28} />
                        </div>
                        <h2 className="portal-card-title">Enterprise & MNCs</h2>
                        <p className="portal-card-desc">
                            Streamline bulk hiring, conduct AI assessments, and schedule interviews with enterprise scale.
                        </p>
                        <div className="portal-card-link">
                            Enter Portal <ArrowRight size={18} />
                        </div>
                    </motion.div>
                </Link>

                <Link to="/startup" style={{ textDecoration: 'none' }}>
                    <motion.div whileHover={{ y: -8 }} className="glass-panel portal-card startup delay-3">
                        <div className="portal-icon-wrapper">
                            <Rocket size={28} />
                        </div>
                        <h2 className="portal-card-title">Startup Ecosystem</h2>
                        <p className="portal-card-desc">
                            Agile hiring with growth analytics. Connect founders, candidates, and visionary investors.
                        </p>
                        <div className="portal-card-link">
                            Enter Portal <ArrowRight size={18} />
                        </div>
                    </motion.div>
                </Link>
            </div>
        </div>
    );
}
