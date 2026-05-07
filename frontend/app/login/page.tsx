'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const router = useRouter();

  const login = async () => {
    try {
      const response = await axios.post(
        'http://localhost:2000/auth/login',
        {
          username,
          password,
        },
      );

      localStorage.setItem(
        'token',
        response.data.access_token,
      );

      alert('Login success');

      router.push('/dashboard');
    } catch (error: any) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Login</h1>

      <input
        className="border p-2 block mb-3"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        className="border p-2 block mb-3"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="bg-black text-white px-4 py-2"
        onClick={login}
      >
        Login
      </button>
    </div>
  );
}