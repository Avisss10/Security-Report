import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BiPlus, BiTrash, BiKey, BiBuilding } from 'react-icons/bi';
import axios from '../../utils/axiosInstance';
import ConfirmDel from '../delConfirm';
import { ui } from '../../styles/ui';

const SUPER_ADMIN = 3;
const ADMIN_LEVELS = [1, 3];

// Simpan perubahan user; data lain diambil dari baris yang ada agar tidak tertimpa
const saveUser = (user, changes) =>
  axios.put(`http://localhost:5000/api/user/${user.id_user}`, {
    nip: user.nip,
    nama_user: user.nama_user,
    id_level: user.id_level,
    id_cabang: user.id_cabang ?? null,
    ...changes,
  });

const Modal = ({ title, onClose, children }) => (
  <div className={ui.overlay}>
    <div className={ui.modal}>
      <div className={ui.modalHeader}>
        <h2 className={ui.modalTitle}>{title}</h2>
        <button className={ui.closeBtn} onClick={onClose}>×</button>
      </div>
      {children}
    </div>
  </div>
);

const Field = ({ label, children }) => (
  <label className="block">
    <span className={ui.label}>{label}</span>
    {children}
  </label>
);

const CabangSelect = ({ value, onChange, cabangList }) => (
  <Field label="Cabang">
    <select className={ui.input} required value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Pilih cabang</option>
      {cabangList.map((c) => (
        <option key={c.id_cabang} value={c.id_cabang}>{c.nama_cabang}</option>
      ))}
    </select>
  </Field>
);

const AddForm = ({ cabangList, onClose, onDone }) => {
  const [form, setForm] = useState({ nama_user: '', nip: '', password: '', id_cabang: '' });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/user', { ...form, id_level: 1, id_cabang: Number(form.id_cabang) });
      toast.success('Admin berhasil ditambahkan');
      onDone();
    } catch {
      // pesan error sudah ditampilkan axiosInstance
    }
  };

  return (
    <Modal title="Tambah admin" onClose={onClose}>
      <form onSubmit={submit}>
        <div className={ui.modalBody}>
          <Field label="Nama">
            <input className={ui.input} required value={form.nama_user}
              onChange={(e) => setForm({ ...form, nama_user: e.target.value })} />
          </Field>
          <Field label="NIP">
            <input type="number" className={ui.input} required value={form.nip}
              onChange={(e) => setForm({ ...form, nip: e.target.value })} />
          </Field>
          <Field label="Password (minimal 6 karakter)">
            <input type="password" minLength={6} className={ui.input} required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Field>
          <CabangSelect value={form.id_cabang} cabangList={cabangList}
            onChange={(v) => setForm({ ...form, id_cabang: v })} />
        </div>
        <div className={ui.modalFooter}>
          <button type="button" className={ui.btnSecondary} onClick={onClose}>Batal</button>
          <button type="submit" className={ui.btnPrimary}>Tambah</button>
        </div>
      </form>
    </Modal>
  );
};

const CabangForm = ({ user, cabangList, onClose, onDone }) => {
  const [cabang, setCabang] = useState(user.id_cabang ? String(user.id_cabang) : '');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await saveUser(user, { id_cabang: Number(cabang) });
      toast.success('Cabang admin berhasil diubah');
      onDone();
    } catch {
      // pesan error sudah ditampilkan axiosInstance
    }
  };

  return (
    <Modal title={`Ubah cabang ${user.nama_user}`} onClose={onClose}>
      <form onSubmit={submit}>
        <div className={ui.modalBody}>
          <CabangSelect value={cabang} cabangList={cabangList} onChange={setCabang} />
          <p className="text-xs text-slate-500">Admin hanya melihat laporan dari cabang ini.</p>
        </div>
        <div className={ui.modalFooter}>
          <button type="button" className={ui.btnSecondary} onClick={onClose}>Batal</button>
          <button type="submit" className={ui.btnPrimary}>Simpan</button>
        </div>
      </form>
    </Modal>
  );
};

const PasswordForm = ({ user, onClose, onDone }) => {
  const [pw, setPw] = useState({ new_password: '', confirm: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (pw.new_password !== pw.confirm) {
      toast.error('Konfirmasi password tidak sama');
      return;
    }
    try {
      await saveUser(user, { password: pw.new_password });
      toast.success('Password berhasil diubah');
      onDone();
    } catch {
      // pesan error sudah ditampilkan axiosInstance
    }
  };

  return (
    <Modal title={`Ubah password ${user.nama_user}`} onClose={onClose}>
      <form onSubmit={submit}>
        <div className={ui.modalBody}>
          <Field label="Password baru">
            <input type="password" minLength={6} className={ui.input} required value={pw.new_password}
              onChange={(e) => setPw({ ...pw, new_password: e.target.value })} />
          </Field>
          <Field label="Ulangi password baru">
            <input type="password" minLength={6} className={ui.input} required value={pw.confirm}
              onChange={(e) => setPw({ ...pw, confirm: e.target.value })} />
          </Field>
        </div>
        <div className={ui.modalFooter}>
          <button type="button" className={ui.btnSecondary} onClick={onClose}>Batal</button>
          <button type="submit" className={ui.btnPrimary}>Simpan</button>
        </div>
      </form>
    </Modal>
  );
};

const KelolaAdmin = () => {
  const me = JSON.parse(localStorage.getItem('user') || '{}');
  const isSuper = me.id_level === SUPER_ADMIN;
  const [admins, setAdmins] = useState([]);
  const [cabangList, setCabangList] = useState([]);
  const [addOpen, setAddOpen] = useState(false);
  const [modal, setModal] = useState(null); // { type: 'cabang' | 'password', user }
  const [toDelete, setToDelete] = useState(null);

  const fetchAdmins = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/user');
      setAdmins(res.data.filter((u) => ADMIN_LEVELS.includes(u.id_level)));
    } catch {
      // pesan error sudah ditampilkan axiosInstance
    }
  };

  useEffect(() => {
    if (!isSuper) return;
    fetchAdmins();
    axios.get('http://localhost:5000/api/cabang').then((res) => setCabangList(res.data)).catch(() => {});
  }, []);

  if (!isSuper) {
    return (
      <div className={`${ui.card} p-8 text-center text-sm text-slate-500`}>
        Halaman ini hanya bisa diakses oleh Super Admin. Login ulang jika baru saja diubah perannya.
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/user/${toDelete.id_user}`);
      toast.success('Admin berhasil dihapus');
      fetchAdmins();
    } catch {
      // pesan error sudah ditampilkan axiosInstance
    } finally {
      setToDelete(null);
    }
  };

  const done = () => {
    setAddOpen(false);
    setModal(null);
    fetchAdmins();
  };

  return (
    <div className="space-y-6">
      <div className={ui.pageHeader}>
        <div>
          <h2 className={ui.pageTitle}>Kelola Admin</h2>
          <p className="mt-1 text-sm text-slate-500">Daftar admin beserta cabang yang boleh mereka lihat</p>
        </div>
        <button className={ui.btnPrimary} onClick={() => setAddOpen(true)}>
          <BiPlus className="text-lg" />
          Tambah admin
        </button>
      </div>

      <div className={ui.card}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className={ui.th}>Nama</th>
                <th className={ui.th}>NIP</th>
                <th className={ui.th}>Peran</th>
                <th className={ui.th}>Cabang</th>
                <th className={ui.th}>Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {admins.map((u) => {
                const isMe = u.id_user === me.id_user;
                const isSuperRow = u.id_level === SUPER_ADMIN;
                return (
                  <tr key={u.id_user} className="hover:bg-slate-50">
                    <td className={`${ui.td} font-medium text-slate-900`}>
                      {u.nama_user} {isMe && <span className={`${ui.badge} ml-2 bg-slate-100 text-slate-600`}>Anda</span>}
                    </td>
                    <td className={ui.td}>{u.nip}</td>
                    <td className={ui.td}>
                      {isSuperRow ? (
                        <span className={`${ui.badge} whitespace-nowrap bg-slate-900 text-white`}>Super Admin</span>
                      ) : (
                        <span className={`${ui.badge} bg-red-50 text-[#D62027]`}>Admin</span>
                      )}
                    </td>
                    <td className={ui.td}>{isSuperRow ? 'Semua cabang' : (u.nama_cabang || '-')}</td>
                    <td className={ui.td}>
                      {isMe || isSuperRow ? (
                        <span className="text-xs text-slate-400">{isMe ? 'Ubah data sendiri di menu Profile' : '—'}</span>
                      ) : (
                        <div className="flex gap-1 whitespace-nowrap">
                          <button className={ui.btnGhost} onClick={() => setModal({ type: 'cabang', user: u })}>
                            <BiBuilding /> Ubah cabang
                          </button>
                          <button className={ui.btnGhost} onClick={() => setModal({ type: 'password', user: u })}>
                            <BiKey /> Ubah password
                          </button>
                          <button className={ui.btnGhostDanger} onClick={() => setToDelete(u)}>
                            <BiTrash /> Hapus
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {addOpen && <AddForm cabangList={cabangList} onClose={() => setAddOpen(false)} onDone={done} />}
      {modal?.type === 'cabang' && (
        <CabangForm user={modal.user} cabangList={cabangList} onClose={() => setModal(null)} onDone={done} />
      )}
      {modal?.type === 'password' && (
        <PasswordForm user={modal.user} onClose={() => setModal(null)} onDone={done} />
      )}

      <ConfirmDel
        isOpen={!!toDelete}
        message={`Hapus admin "${toDelete?.nama_user}"?`}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />

      <ToastContainer position="top-center" />
    </div>
  );
};

export default KelolaAdmin;
