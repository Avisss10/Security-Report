import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosInstance';
import { ui } from '../../styles/ui';

const AddSecurityModal = ({ isOpen, onClose, onAddSecurity }) => {
  const [formData, setFormData] = useState({
    nip: '',
    nama_user: '',
    password: '',
    id_cabang: '',
    id_level: 2,
  });

  const [cabangOptions, setCabangOptions] = useState([]);

  useEffect(() => {
    if (isOpen) {
      axios
        .get('http://localhost:5000/api/cabang')
        .then((res) => setCabangOptions(res.data))
        .catch((err) => console.error('Gagal fetch cabang:', err));
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onAddSecurity(formData);
      setFormData({
        nip: '',
        nama_user: '',
        password: '',
        id_cabang: '',
        id_level: 2,
      });
      onClose();
    } catch (error) {
      console.error('Gagal menambahkan security:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={ui.overlay}>
      <div className={ui.modal}>
        <div className={ui.modalHeader}>
          <h2 className={ui.modalTitle}>Tambah Security</h2>
          <button className={ui.closeBtn} onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={ui.modalBody}>
            <div>
              <label htmlFor="nip" className={ui.label}>NIP</label>
              <input
                id="nip"
                type="number"
                name="nip"
                value={formData.nip}
                onChange={handleChange}
                className={ui.input}
                required
              />
            </div>

            <div>
              <label htmlFor="nama_user" className={ui.label}>Nama</label>
              <input
                id="nama_user"
                type="text"
                name="nama_user"
                value={formData.nama_user}
                onChange={handleChange}
                className={ui.input}
                required
              />
            </div>

            <div>
              <label htmlFor="password" className={ui.label}>Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={ui.input}
                required
              />
            </div>

            <div>
              <label htmlFor="id_cabang" className={ui.label}>Cabang</label>
              <select
                id="id_cabang"
                name="id_cabang"
                value={formData.id_cabang}
                onChange={handleChange}
                className={ui.input}
                required
              >
                <option value="">Pilih Cabang</option>
                {cabangOptions.map((opt) => (
                  <option key={opt.id_cabang} value={opt.id_cabang}>
                    {opt.nama_cabang}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={ui.label}>Level</label>
              <input
                type="text"
                value="Security"
                readOnly
                disabled
                className={`${ui.input} bg-slate-50 text-slate-500`}
              />
            </div>
          </div>

          <div className={ui.modalFooter}>
            <button type="button" className={ui.btnSecondary} onClick={onClose}>Batal</button>
            <button type="submit" className={ui.btnPrimary}>Tambah</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSecurityModal;
