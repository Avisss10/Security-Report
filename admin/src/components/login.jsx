import React, { useState } from 'react';
import axios from '../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BiShieldAlt } from 'react-icons/bi';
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
      if (err.response && err.response.status === 401) {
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
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900">
            <BiShieldAlt className="text-2xl text-white" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold tracking-widest text-slate-900">SECURITY REPORT</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-slate-900">Login</h2>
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
              className={`${ui.btnPrimary} w-full justify-center py-2.5`}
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
