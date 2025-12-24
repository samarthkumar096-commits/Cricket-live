import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '../services/authService';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    const user = await AuthService.login();
    onLogin(user);
    setLoading(false);
    navigate('/');
  };

  const handleAdminLogin = async () => {
    setLoading(true);
    const user = await AuthService.adminLogin();
    onLogin(user);
    setLoading(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="text-center mb-10">
        <div className="inline-block p-4 rounded-full bg-blue-900/30 mb-4 border border-blue-500/30">
            <i className="fas fa-baseball-ball text-5xl text-blue-400"></i>
        </div>
        <h1 className="text-4xl font-black text-white italic tracking-tighter">CricLive <span className="text-blue-500">Pro</span></h1>
        <p className="text-gray-400 mt-2">Live Scores, Real Cash.</p>
      </div>

      <div className="w-full max-w-sm space-y-4">
        <button 
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-white text-gray-900 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:bg-gray-100 transition-all active:scale-95 disabled:opacity-70">
          {loading ? (
             <span className="animate-spin h-5 w-5 border-2 border-gray-500 border-t-transparent rounded-full"></span>
          ) : (
            <>
               <i className="fab fa-google text-red-500 text-xl"></i>
               Continue with Google
            </>
          )}
        </button>

        <div className="relative py-2">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-700"></span></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-black px-2 text-gray-500">Or</span></div>
        </div>

        <button 
          onClick={handleAdminLogin}
          className="w-full bg-gray-800 text-gray-300 font-semibold py-3 px-4 rounded-xl border border-gray-700 hover:bg-gray-700 transition-all">
          Admin Demo Login
        </button>
      </div>

      <p className="mt-8 text-xs text-gray-500 text-center px-4">
        By continuing, you agree to our Terms of Service & Privacy Policy.
      </p>
    </div>
  );
};

export default Login;