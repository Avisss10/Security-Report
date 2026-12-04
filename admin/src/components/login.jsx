import React, { useState } from 'react';
import axios from '../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ui } from '../styles/ui';

const Login = ({ onLogin }) => {
  const [nip, setNip] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nip || !password) {
      toast.error('NIP dan Password harus diisi');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        nip,
        password,
      });

      const user = res.data.user;
      const token = res.data.token;

      // Simpan user dan token ke localStorage
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);

      if (onLogin) onLogin(user);

      toast.success('Login berhasil');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } catch (err) {
      // 401 = password salah, 404 = NIP tidak ditemukan (keduanya tampil sama)
      if (err.response && (err.response.status === 401 || err.response.status === 404)) {
        toast.error('NIP atau Password salah.');
      } else {
        toast.error('Server error, silakan coba lagi.');
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3">
          <img src="/telkom-logo.png" alt="Telkom Indonesia" className="h-20" />
          <div className="text-center">
            <p className="text-sm font-semibold tracking-widest text-slate-900">ADMIN PANEL</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-slate-900">Login Admin</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-nip" className={ui.label}>NIP</label>
              <input
                id="login-nip"
                type="text"
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                placeholder="Nip"
                className={ui.input}
              />
            </div>
            <div>
              <label htmlFor="login-password" className={ui.label}>Password</label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={ui.input}
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#D62027] py-2.5 text-sm font-medium text-white transition hover:bg-[#B01B21]"
            >
              Log In
            </button>
          </form>
        </div>
      </div>
      <ToastContainer position="top-center" />
    </div>
  );
};

export default Login;
