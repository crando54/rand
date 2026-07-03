"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      router.push('/admin'); // If successful, go to Admin Dashboard
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Admin Access</h2>
          <p className="mt-2 text-sm text-surface-300">Enter your credentials</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && <p className="text-red-500 text-center text-sm">{error}</p>}
          <div className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full bg-surface-100 border-none rounded-2xl p-4 text-foreground placeholder:text-surface-300 focus:ring-2 focus:ring-white/20 transition-all outline-none shadow-premium"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-surface-100 border-none rounded-2xl p-4 text-foreground placeholder:text-surface-300 focus:ring-2 focus:ring-white/20 transition-all outline-none shadow-premium"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-foreground text-background font-bold py-4 rounded-2xl hover:opacity-90 transition-all shadow-premium"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}