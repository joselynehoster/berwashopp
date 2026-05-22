import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [UserName, setUserName] = useState('');
  const [Password, setPassword] = useState('');

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://localhost:5000/api/login',
        { UserName, Password }
      );

      // SAVE TOKEN
      localStorage.setItem('token', res.data.token);
      alert('Login Successful');

      // GO TO DASHBOARD
      navigate('/dashboard');
    } catch (err) {
      console.log(err);
      alert('Invalid Username or Password');
    }
  };

  return (
    <div className="bg-slate-900 text-slate-100 font-sans antialiased min-h-screen flex items-center justify-center p-4">
      
      {/* Login Card Container */}
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-8 space-y-6">
        
        {/* Header Titles */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold tracking-wider uppercase text-emerald-400">
            BERWA SHOP
          </h1>
          <h2 className="text-lg text-slate-400 font-medium">
            Sign in to your account
          </h2>
        </div>

        {/* Login Form */}
        <form onSubmit={login} className="space-y-5">
          
          {/* Username Input Group */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-300">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={UserName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-200"
              required
            />
          </div>

          {/* Password Input Group */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-300">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition duration-200"
              required
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 px-4 rounded-lg transition duration-200 shadow-md transform active:scale-[0.98]"
          >
            Login
          </button>

        </form>

        {/* Form Footer Links */}
        <div className="text-center pt-2 border-t border-slate-700 text-sm">
          <p className="text-slate-400 inline">Don't have an account? </p>
          <Link 
            to="/register" 
            className="text-emerald-400 hover:text-emerald-300 font-medium underline underline-offset-4 transition duration-200"
          >
            Create Account
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;