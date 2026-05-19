import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Shield, KeyRound, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AdminLogin() {
  const { login, role } = useAppStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  // If already logged in, show a simplistic admin dashboard with a link to add new problem
  if (role !== 'guest') {
    return (
      <div className="flex-1 py-12 px-4 flex justify-center">
        <div className="w-full max-w-md bg-white dark:bg-[#1e1e2e] p-8 border border-gray-200 dark:border-[#313244]">
          <div className="flex items-center justify-center w-12 h-12 bg-green-50 text-green-600 rounded-full mb-4 mx-auto">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-center mb-2">Welcome, {role}</h2>
          <p className="text-gray-500 dark:text-[#a6adc8] text-sm text-center mb-8">
            You are logged in and can manage problems.
          </p>
          
          <button 
             onClick={() => navigate('/admin/edit/new')}
             className="w-full bg-[#004b91] dark:bg-[#89b4fa] dark:text-[#11111b] hover:bg-blue-800 dark:hover:bg-[#b4befe] text-white py-2 rounded font-medium flex items-center justify-center transition-colors"
          >
            Create New Problem
          </button>
        </div>
      </div>
    );
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(username, password);
    if (!success) {
      setError(true);
    } else {
      setError(false);
    }
  };

  return (
    <div className="flex-1 py-12 px-4 flex justify-center">
      <div className="w-full max-w-md bg-white dark:bg-[#1e1e2e] p-8 border border-gray-200 dark:border-[#313244] shadow-sm">
        <div className="flex justify-center mb-6 text-[#004b91] dark:text-[#89b4fa]">
          <KeyRound className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-bold text-center text-[#111] dark:text-[#cdd6f4] mb-6">Admin Login</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded flex items-center">
            <AlertCircle className="w-4 h-4 mr-2" /> Invalid credentials. Check setup docs.
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#bac2de] mb-1">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-[#45475a] rounded focus:outline-none focus:border-[#004b91] dark:focus:border-[#89b4fa] dark:border-[#89b4fa]" 
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#bac2de] mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-[#45475a] rounded focus:outline-none focus:border-[#004b91] dark:focus:border-[#89b4fa] dark:border-[#89b4fa]" 
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-[#111] hover:bg-black text-white font-medium py-2 px-4 rounded transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
