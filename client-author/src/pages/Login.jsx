import { useState } from 'react';
import { API_URL } from '../config.js';

function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      // Persist token in browser storage
      localStorage.setItem('token', data.token);
      // Notify parent component to update auth state
      onLoginSuccess(data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='max-w-md mx-auto mt-16 p-8 bg-gray-800 rounded-lg border border-gray-700'>
      <h2 className='text-2xl font-bold mb-6 text-center text-white'>
        Author Login
      </h2>

      {error && (
        <div className='mb-4 p-3 bg-red-900/50 border border-red-700 text-red-200 text-sm rounded'>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label className='block text-sm font-medium text-gray-300 mb-1'>
            Username
          </label>
          <input
            type='text'
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className='w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-300 mb-1'>
            Password
          </label>
          <input
            type='password'
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500'
          />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='w-full py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium rounded transition'
        >
          {loading ? 'Logging in...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}

export default Login;
