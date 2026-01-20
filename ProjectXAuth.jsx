import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, User, MapPin, Eye, EyeOff } from 'lucide-react';
import { useToast } from './ToastContext.jsx';

const InputField = ({ icon: Icon, type, placeholder, value, onChange, name, showPassword, onTogglePassword }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div
      className={`relative flex items-center gap-4 px-6 py-4 bg-white border-2 rounded-2xl transition-all duration-200 ${
        isFocused ? 'border-black shadow-sm' : 'border-gray-200 hover:border-gray-300'
      }`}
    >
      <Icon
        className={`w-5 h-5 transition-colors duration-200 ${isFocused ? 'text-black' : 'text-gray-400'}`}
        strokeWidth={2}
      />
      {type === 'password' ? (
        <>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            name={name}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="flex-1 bg-transparent border-0 outline-none text-lg font-medium placeholder:text-gray-400"
          />
          <button
            type="button"
            onClick={onTogglePassword}
            className="text-gray-400 hover:text-black transition-colors p-1 rounded-lg hover:bg-gray-100"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 bg-transparent border-0 outline-none text-lg font-medium placeholder:text-gray-400"
        />
      )}
    </div>
  );
};

const ProjectXAuth = ({ onBack, onAuthComplete }) => {
  const [currentPage, setCurrentPage] = useState('signup'); // signup, login, reset
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const toast = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    location: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (currentPage === 'signup') {
        // Basic validation
        if (!formData.name || !formData.email || !formData.password || !formData.location) {
          setError('Please fill all fields');
          setLoading(false);
          return;
        }

        // Simulate signup - store in localStorage
        const userData = {
          id: Date.now().toString(),
          name: formData.name,
          fullName: formData.name,
          email: formData.email,
          location: formData.location,
          role: 'job_seeker'
        };

        // Save to localStorage
        try {
          localStorage.setItem('projectx_user', JSON.stringify(userData));
        } catch (storageError) {
          console.warn('Error saving user to localStorage:', storageError);
          toast?.showError('Account created but session may not persist.');
        }

        toast?.showSuccess('Account created successfully!');
        onAuthComplete(userData);
      } else if (currentPage === 'login') {
        if (!formData.email || !formData.password) {
          setError('Please enter email and password');
          setLoading(false);
          return;
        }

        // Check localStorage for user
        try {
          const savedUser = localStorage.getItem('projectx_user');
          if (savedUser) {
            const user = JSON.parse(savedUser);
            if (user && user.email === formData.email) {
              // In a real app, you'd verify the password
              toast?.showSuccess('Welcome back!');
              onAuthComplete(user);
            } else {
              setError('Invalid email or password');
              setLoading(false);
              return;
            }
          } else {
            setError('No account found. Please sign up first.');
            setLoading(false);
            return;
          }
        } catch (storageError) {
          console.warn('Error reading from localStorage:', storageError);
          setError('Unable to access local storage. Please try again.');
          setLoading(false);
          return;
        }
      } else if (currentPage === 'reset') {
        if (!formData.email) {
          setError('Please enter your email');
          setLoading(false);
          return;
        }

        // Mock password reset
        toast?.showSuccess('Password reset link sent to your email! (Mock - no email sent)');
        setCurrentPage('login');
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError(err.message || 'An error occurred. Please try again.');
      toast?.showError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-8 left-8 p-3 hover:bg-white rounded-full transition-all duration-200 flex items-center gap-2 text-gray-600 hover:text-black"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back</span>
      </button>

      {/* Auth Card */}
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">P</span>
          </div>
          <h1 className="text-3xl font-bold">ProjectX</h1>
          <p className="text-gray-600 mt-2">
            {currentPage === 'signup' && 'Create your account'}
            {currentPage === 'login' && 'Welcome back'}
            {currentPage === 'reset' && 'Reset your password'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {currentPage === 'signup' && (
            <>
              <InputField
                icon={User}
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />
              <InputField
                icon={Mail}
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
              <InputField
                icon={Lock}
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />
              <InputField
                icon={MapPin}
                type="text"
                name="location"
                placeholder="Location (e.g., Yangon, Myanmar)"
                value={formData.location}
                onChange={handleChange}
              />
            </>
          )}

          {currentPage === 'login' && (
            <>
              <InputField
                icon={Mail}
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
              <InputField
                icon={Lock}
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setCurrentPage('reset')}
                  className="text-gray-600 hover:text-black text-sm"
                >
                  Forgot password?
                </button>
              </div>
            </>
          )}

          {currentPage === 'reset' && (
            <InputField
              icon={Mail}
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-black text-white rounded-2xl font-medium text-lg hover:bg-gray-800 transition-all duration-200 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : (
              <>
                {currentPage === 'signup' && 'Create Account'}
                {currentPage === 'login' && 'Log In'}
                {currentPage === 'reset' && 'Send Reset Link'}
              </>
            )}
          </button>
        </form>

        {/* Switch between signup/login */}
        <div className="text-center mt-8">
          {currentPage === 'signup' && (
            <p className="text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => setCurrentPage('login')}
                className="text-black font-medium hover:underline"
              >
                Log in
              </button>
            </p>
          )}
          {(currentPage === 'login' || currentPage === 'reset') && (
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => setCurrentPage('signup')}
                className="text-black font-medium hover:underline"
              >
                Sign up
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectXAuth;
