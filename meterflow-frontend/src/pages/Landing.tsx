import { useUser } from "../contexts/UserContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../types/user";
import { setApiKey, setUser } from "../utlis/auth";

export default function Landing() {
  const { setUser: setContextUser } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-login if already authenticated
    const apiKey = localStorage.getItem('apiKey');
    if (apiKey) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const loginAsRole = (role: 'user' | 'admin') => {
    const mockApiKey = `mf_${role}_${Math.random().toString(36).substring(2, 9)}`;
    const mockUser: User = {
      email: role === 'admin' ? 'admin@meterflow.com' : 'user@meterflow.com',
      apiKey: mockApiKey,
      plan: 'Pro',
      role
    };

    setApiKey(mockApiKey);
    setUser(mockUser);
    setContextUser(mockUser);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-purple-600 to-indigo-600 flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Welcome to <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">MeterFlow</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Advanced API analytics and monitoring platform. Choose your role to get started.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* User Role Card */}
          <div 
            className="group cursor-pointer bg-white/20 backdrop-blur-xl rounded-3xl p-10 border border-white/30 hover:border-white/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl shadow-xl"
            onClick={() => loginAsRole('user')}
          >
            <div className="w-20 h-20 bg-green-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">User</h3>
            <p className="text-lg text-purple-100 mb-8 leading-relaxed">Track your personal API usage, manage keys, view analytics.</p>
            <div className="bg-white/10 px-6 py-3 rounded-2xl font-semibold text-white group-hover:bg-white/20 transition-all">
              Get Started as User →
            </div>
          </div>

          {/* Admin Role Card */}
          <div 
            className="group cursor-pointer bg-white/20 backdrop-blur-xl rounded-3xl p-10 border border-white/30 hover:border-white/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl shadow-xl"
            onClick={() => loginAsRole('admin')}
          >
            <div className="w-20 h-20 bg-red-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">Admin</h3>
            <p className="text-lg text-purple-100 mb-8 leading-relaxed">Manage users, monitor platform-wide metrics, configure system settings.</p>
            <div className="bg-white/10 px-6 py-3 rounded-2xl font-semibold text-white group-hover:bg-white/20 transition-all">
              Access Admin Panel →
            </div>
          </div>
        </div>

        <p className="mt-12 text-purple-200 text-lg">
          Already have an account? Use the role selector above or login with your API key.
        </p>
      </div>
    </div>
  );
}

