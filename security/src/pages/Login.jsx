import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Shield } from 'lucide-react';
import { toast } from 'react-toastify';
import '../styles/toastStyles.css';

const Login = () => {
  const navigate = useNavigate();
  const [nip, setNip] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        nip,
        password,
      });

      const { user, token } = res.data;
      if (user.id_level !== 2) {
        toast.error('Hanya user level 2 (security) yang dapat login.');
        return;
      }
      // Simpan user info dan token
      localStorage.setItem('id_user', user.id_user);
      localStorage.setItem('id_cabang', user.id_cabang);
      localStorage.setItem('nama_cabang', user.nama_cabang);
      localStorage.setItem('nama_user', user.nama_user);
      localStorage.setItem('nip', user.nip);
      localStorage.setItem('token', token);

      navigate('/dashboard');
      toast.success('Login berhasil!');
    } catch (err) {
      console.error('Login error:', err); // Debug log
      toast.error('NIP atau password salah.');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <div className="mb-8 flex flex-col items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900">
          <Shield className="h-6 w-6 text-white" />
        </div>
        <div className="text-sm font-semibold tracking-widest text-slate-900">SECURITY REPORT</div>
      </div>

      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-slate-900">Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          {error && <div className="text-sm text-red-600">{error}</div>}

          <div>
            <label htmlFor="nip" className="mb-1 block text-sm font-medium text-slate-700">NIP</label>
            <input
              id="nip"
              type="text"
              value={nip}
              onChange={(e) => setNip(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
