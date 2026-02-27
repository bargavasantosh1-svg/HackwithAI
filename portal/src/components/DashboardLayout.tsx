import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, Home } from 'lucide-react';

interface SidebarItem {
    icon: ReactNode;
    label: string;
    path: string;
}

interface DashboardLayoutProps {
    children: ReactNode;
    navItems: SidebarItem[];
    portalName: string;
    userRole: string;
    accentClass?: string;
    logoIcon: ReactNode;
}

export default function DashboardLayout({
    children, navItems, portalName, userRole, accentClass = "portal-card", logoIcon
}: DashboardLayoutProps) {
    const location = useLocation();

    return (
        <div className="dashboard-grid animate-fade-in">
            {/* Sidebar */}
            <aside className="sidebar">
                <div style={{ paddingBottom: '24px', borderBottom: '1px solid var(--neutral-border)' }}>
                    <Link to="/" className="sidebar-logo">
                        <span style={{ color: accentClass === 'startup' ? 'var(--accent)' : 'var(--primary)' }}>
                            {logoIcon}
                        </span>
                        {portalName}
                    </Link>
                    <div className={`badge ${accentClass === 'startup' ? 'badge-accent' : 'badge-primary'}`} style={{ marginTop: 8 }}>
                        {userRole} Portal
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item, idx) => (
                        <Link
                            key={idx}
                            to={item.path}
                            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                            style={location.pathname === item.path && accentClass === 'startup' ? {
                                borderLeftColor: 'var(--accent)',
                                color: 'var(--accent)',
                                background: 'rgba(236,72,153,0.1)'
                            } : {}}
                        >
                            {item.icon} {item.label}
                        </Link>
                    ))}
                </nav>

                <div style={{ paddingTop: '24px', borderTop: '1px solid var(--neutral-border)' }}>
                    <Link to="/" className="nav-item">
                        <LogOut size={18} /> Exit Portal
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <div className="bg-gradient-glow" style={accentClass === 'startup' ? {
                    background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, rgba(10,10,11,0) 70%)'
                } : {}}></div>
                {children}
            </main>
        </div>
    );
}
