import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from '../../utils/axiosInstance';
import profileImage from '../../img/profile.jpeg';
import { ui } from '../../styles/ui';

const Profile = () => {
  // Data admin disimpan saat login (lihat login.jsx)
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || '{}'));
  const [form, setForm] = useState({ nama_user: user.nama_user || '', nip: user.nip || '' });
  const [pass, setPass] = useState({ current_password: '', new_password: '', confirm: '' });

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/user/${user.id_user}`, {
        nip: form.nip,
        nama_user: form.nama_user,
        id_level: user.id_level,
        id_cabang: user.id_cabang ?? null,
      });
      const updated = { ...user, nip: form.nip, nama_user: form.nama_user };
      localStorage.setItem('user', JSON.stringify(updated));
      setUser(updated);
      toast.success('Profil berhasil diperbarui');
    } catch {
      // pesan error sudah ditampilkan oleh axiosInstance
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (pass.new_password !== pass.confirm) {
      toast.error('Konfirmasi password tidak sama');
      return;
    }
    try {
      await axios.put('http://localhost:5000/api/user/me/password', {
        current_password: pass.current_password,
        new_password: pass.new_password,
      });
      setPass({ current_password: '', new_password: '', confirm: '' });
      toast.success('Password berhasil diubah');
    } catch {
      // pesan error sudah ditampilkan oleh axiosInstance
    }
  };

  return (
    <div className="space-y-6">
      <div className={ui.pageHeader}>
        <div>
          <h2 className={ui.pageTitle}>Profile</h2>
          <p className="mt-1 text-sm text-slate-500">Kelola data akun admin</p>
        </div>
      </div>

      <div className={`${ui.card} flex items-center gap-5 p-6`}>
        <img
          src={profileImage}
          alt="Foto profil"
          className="h-20 w-20 rounded-full object-cover ring-4 ring-slate-100"
        />
        <div>
          <p className="text-lg font-semibold text-slate-900">{user.nama_user || '-'}</p>
          <p className="text-sm text-slate-500">NIP {user.nip || '-'}</p>
          <span className={`${ui.badge} mt-2 bg-red-50 text-[#D62027]`}>Admin</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form onSubmit={handleSave} className={`${ui.card} space-y-4 p-6`}>
          <h3 className="text-base font-semibold text-slate-900">Data akun</h3>
          <div>
            <label htmlFor="nama_user" className={ui.label}>Nama</label>
            <input
              id="nama_user"
              type="text"
              value={form.nama_user}
              onChange={(e) => setForm({ ...form, nama_user: e.target.value })}
              className={ui.input}
              required
            />
          </div>
          <div>
            <label htmlFor="nip" className={ui.label}>NIP</label>
            <input
              id="nip"
              type="number"
              value={form.nip}
              onChange={(e) => setForm({ ...form, nip: e.target.value })}
              className={ui.input}
              required
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className={ui.btnPrimary}>Simpan perubahan</button>
          </div>
        </form>

        <form onSubmit={handlePassword} className={`${ui.card} space-y-4 p-6`}>
          <h3 className="text-base font-semibold text-slate-900">Ganti password</h3>
          <div>
            <label htmlFor="current_password" className={ui.label}>Password lama</label>
            <input
              id="current_password"
              type="password"
              value={pass.current_password}
              onChange={(e) => setPass({ ...pass, current_password: e.target.value })}
              className={ui.input}
              required
            />
          </div>
          <div>
            <label htmlFor="new_password" className={ui.label}>Password baru</label>
            <input
              id="new_password"
              type="password"
              minLength={6}
              value={pass.new_password}
              onChange={(e) => setPass({ ...pass, new_password: e.target.value })}
              className={ui.input}
              required
            />
          </div>
          <div>
            <label htmlFor="confirm_password" className={ui.label}>Ulangi password baru</label>
            <input
              id="confirm_password"
              type="password"
              minLength={6}
              value={pass.confirm}
              onChange={(e) => setPass({ ...pass, confirm: e.target.value })}
              className={ui.input}
              required
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className={ui.btnPrimary}>Ganti password</button>
          </div>
        </form>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
};

export default Profile;
