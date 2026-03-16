import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Normal User'
  });
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

    if (existingUsers.find(u => u.email === formData.email)) {
      alert("Email already exists!");
      return;
    }

    // Creating a username from first and last name for your existing logic
    const newUser = {
      ...formData,
      username: `${formData.firstName}${formData.surname}`.toLowerCase()
    };

    localStorage.setItem('users', JSON.stringify([...existingUsers, newUser]));
    alert("Signup Successful!");
    navigate('/login');
  };

  return (
    <div className="relative min-h-screen bg-[#050d0a] flex flex-col items-center justify-center font-instrument overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-[-10%] w-[500px] h-[500px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-[-5%] w-[400px] h-[400px] bg-green-900/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Top Logo */}
      <div className="absolute top-8 left-12">
        <h1 className="text-white text-2xl font-bold tracking-widest">CIVICLENS</h1>
      </div>

      {/* Sign In Card */}
      <div className="relative z-10 w-full max-w-2xl bg-black/60 backdrop-blur-xl border border-white/5 p-12 rounded-[2.5rem] shadow-2xl">
        <h2 className="text-white text-5xl font-bold text-center mb-12 uppercase tracking-tight">SIGN IN</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Row */}
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Enter Name"
              className="w-1/2 bg-transparent border border-white/20 p-4 rounded-md text-white placeholder:text-gray-500 focus:border-emerald-500 outline-none transition-all"
              required
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            />
            <input
              type="text"
              placeholder="Enter Surname"
              className="w-1/2 bg-transparent border border-white/20 p-4 rounded-md text-white placeholder:text-gray-500 focus:border-emerald-500 outline-none transition-all"
              required
              onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
            />
          </div>

          {/* Email */}
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full bg-transparent border border-white/20 p-4 rounded-md text-white placeholder:text-gray-500 focus:border-emerald-500 outline-none transition-all"
            required
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter Password"
            className="w-full bg-transparent border border-white/20 p-4 rounded-md text-white placeholder:text-gray-500 focus:border-emerald-500 outline-none transition-all"
            required
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          {/* Confirm Password */}
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full bg-transparent border border-white/20 p-4 rounded-md text-white placeholder:text-gray-500 focus:border-emerald-500 outline-none transition-all"
            required
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          />

          <div className="text-left">
            <a href="#" className="text-xs text-gray-400 transition-colors">Forget Password?</a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full border border-white/40 py-4 rounded-md text-white text-xl font-semibold hover:bg-white  transition-all active:scale-[0.98]"
          >
            Sign In
          </button>

          {/* Footer Link */}
          <div className="text-right pt-4">
            <p className="text-gray-400 text-sm">
              Already Signed in? <br />
              <button 
                onClick={() => navigate('/login')} 
                className="text-white hover:underline font-medium"
              >
                Try Logging in
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;