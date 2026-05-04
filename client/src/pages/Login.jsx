import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, ArrowRight } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login(username, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.msg);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center p-3 bg-primary rounded-2xl shadow-lg shadow-primary/20 mb-4">
                        <GraduationCap className="text-white" size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
                    <p className="text-slate-500 mt-2">Sign in to manage your students</p>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-medium">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Username</label>
                            <input 
                                type="text" 
                                className="input"
                                placeholder="Enter your username"
                                value={username} 
                                onChange={(e) => setUsername(e.target.value)} 
                                required 
                            />
                        </div>
                        <div>
                            <div className="flex justify-between mb-1.5">
                                <label className="text-sm font-semibold text-slate-700">Password</label>
                            </div>
                            <input 
                                type="password" 
                                className="input"
                                placeholder="••••••••"
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                            />
                        </div>
                        <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2 py-3">
                            <span>Sign In</span>
                            <ArrowRight size={18} />
                        </button>
                    </form>
                </div>

                <p className="mt-8 text-center text-slate-600">
                    Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Create one</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
