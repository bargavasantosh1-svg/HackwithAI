import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Lock, Mail, ArrowLeft, Loader2 } from 'lucide-react';

export default function MNCHRLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Mock authentication without strict backend dependence
        setTimeout(() => {
            try {
                if (email === 'hr@mnc.com' && password === 'hrpassword123') {
                    // Success! Move to the dashboard.
                    localStorage.setItem('hr_token', 'mock-token-12345');
                    navigate('/mnc/hr-dashboard');
                } else {
                    throw new Error('Incorrect email or password');
                }
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }, 1000); // simulate network delay
    };

    return (
        <div className="landing-container animate-fade-in" style={{ justifyContent: 'center' }}>
            <button
                onClick={() => navigate('/mnc')}
                className="btn btn-secondary"
                style={{ position: 'absolute', top: 32, left: 32 }}
            >
                <ArrowLeft size={18} /> Back Selection
            </button>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="glass-panel"
                style={{ width: '100%', maxWidth: 440, padding: '40px' }}
            >
                <div className="text-center mb-8">
                    <div className="portal-icon-wrapper mx-auto mb-4" style={{ width: 64, height: 64 }}>
                        <Users size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Enterprise HR Login</h2>
                    <p className="text-sm text-gray-400">Secured Access</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm flex items-center justify-center">
                        {error}
                    </div>
                )}

                {/* Demo Credentials note for hackathon evaluation */}
                <div className="bg-blue-500/10 border border-blue-500/30 p-3 rounded-lg mb-6 text-sm text-blue-300 text-center">
                    <strong>Demo Account:</strong> <br /> email: hr@mnc.com | pass: hrpassword123
                </div>

                <form onSubmit={handleLogin}>
                    <div className="input-group mb-4">
                        <label className="input-label">Corporate Email</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Mail size={18} />
                            </div>
                            <input
                                type="email"
                                className="input-field w-full pl-10"
                                placeholder="name@enterprise.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group mb-8">
                        <label className="input-label">Secure Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Lock size={18} />
                            </div>
                            <input
                                type="password"
                                className="input-field w-full pl-10"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-full"
                        disabled={loading}
                        style={{ padding: '14px' }}
                    >
                        {loading ? <Loader2 size={20} className="animate-spin" /> : 'Authenticate & Login'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
