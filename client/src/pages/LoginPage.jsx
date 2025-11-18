import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ setIsAuthenticated }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3001/api/login', { username, password });
      if (response.data.success) {
        setIsAuthenticated(true);
        // Here you would typically save a token to localStorage or context
        navigate('/dashboard');
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      setError('Failed to connect to the server. Please try again later.');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden p-4 sm:p-6 lg:p-8 bg-background-light dark:bg-background-dark">
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-1 gap-12 rounded-xl bg-white dark:bg-background-dark md:grid-cols-2 md:shadow-lg dark:md:border dark:md:border-slate-800">
          {/* Left Column: Branding */}
          <div className="relative hidden items-center justify-center rounded-l-xl bg-primary/10 p-8 md:flex md:flex-col">
            <div className="flex flex-col items-center text-center">
              <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-primary text-white">
                <span className="material-symbols-outlined text-5xl">school</span>
              </div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-white">Northwood High Gradebook</h1>
              <p className="mt-2 text-base text-[#616f89] dark:text-slate-400">Connecting Teachers, Students, and Success.</p>
            </div>
          </div>

          {/* Right Column: Login Form */}
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <div className="w-full max-w-md">
              <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-[#111318] dark:text-white sm:text-3xl">Secure Sign In</h1>
              <p className="mt-2 text-base text-[#616f89] dark:text-slate-400">Welcome back! Please enter your details.</p>

              <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                {/* Username or Email Field */}
                <label className="flex flex-col w-full">
                  <p className="font-display text-base font-medium leading-normal pb-2 text-[#111318] dark:text-slate-300">Username or Email</p>
                  <div className="flex w-full flex-1 items-stretch rounded-lg">
                    <span className="flex items-center justify-center rounded-l-lg border border-r-0 border-[#dbdfe6] dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-[#616f89] dark:text-slate-400">
                      <span className="material-symbols-outlined">person</span>
                    </span>
                    <input
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-[#111318] focus:outline-0 focus:ring-2 focus:ring-primary/50 dark:focus:ring-primary/50 border border-[#dbdfe6] bg-white h-12 placeholder:text-[#616f89] p-3 text-base font-normal leading-normal dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder-slate-400"
                      placeholder="Enter your username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </div>
                </label>

                {/* Password Field */}
                <label className="flex flex-col w-full">
                  <p className="font-display text-base font-medium leading-normal pb-2 text-[#111318] dark:text-slate-300">Password</p>
                  <div className="flex w-full flex-1 items-stretch rounded-lg">
                    <span className="flex items-center justify-center rounded-l-lg border border-r-0 border-[#dbdfe6] dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-[#616f89] dark:text-slate-400">
                      <span className="material-symbols-outlined">lock</span>
                    </span>
                    <input
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-[#111318] focus:outline-0 focus:ring-2 focus:ring-primary/50 dark:focus:ring-primary/50 border border-[#dbdfe6] bg-white h-12 placeholder:text-[#616f89] p-3 text-base font-normal leading-normal dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder-slate-400"
                      placeholder="Enter your password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </label>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                {/* Login Button */}
                <button
                  className="flex w-full items-center justify-center rounded-lg bg-primary px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark h-12"
                  type="submit"
                >
                  Log In
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
