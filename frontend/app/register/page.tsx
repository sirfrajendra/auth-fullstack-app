'use client';

import { useState } from 'react';
import axios from 'axios';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const register = async () => {
    try {
      const response = await axios.post(
        'http://localhost:2000/auth/register',
        {
          username,
          password,
        },
      );

      alert(response.data.message);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Register</h1>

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
        onClick={register}
      >
        Register
      </button>
    </div>
  );
}