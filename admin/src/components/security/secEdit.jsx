import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosInstance';
import { ui } from '../../styles/ui';

const EditSecurityModal = ({ isOpen, onClose, securityData, onUpdateSecurity }) => {
  const [formData, setFormData] = useState({
    id: '',
    nip: '',
    nama_user: '',
    password: '',
    id_cabang: '',
    id_level: 2,
  });

  const [cabangOptions, setCabangOptions] = useState([]);

  // Fetch daftar cabang dari backend
  useEffect(() => {
    axios.get('http://localhost:5000/api/cabang')
      .then(res => setCabangOptions(res.data))
      .catch(err => console.error('Gagal fetch cabang:', err));
  }, []);

  // Set data awal saat modal dibuka
  useEffect(() => {
    if (securityData) {
      setFormData({
        id: securityData.id,
        nip: securityData.nip,
        nama_user: securityData.name,
        password: '', // hash tidak ditampilkan; kosong = tidak diubah
        id_cabang: securityData.id_cabang || '',
        id_level: 2,
      });
    }
  }, [securityData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateSecurity(formData);
  };

  if (!isOpen) return null;

  return (
    <div className={ui.overlay}>
      <div className={ui.modal}>
        <div className={ui.modalHeader}>
          <h2 className={ui.modalTitle}>Edit Security</h2>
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
                placeholder="Biarkan kosong jika tidak diubah"
                className={ui.input}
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
                disabled
                readOnly
                className={`${ui.input} bg-slate-50 text-slate-500`}
              />
            </div>
          </div>

          <div className={ui.modalFooter}>
            <button type="button" className={ui.btnSecondary} onClick={onClose}>Cancel</button>
            <button type="submit" className={ui.btnPrimary}>Update Security</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSecurityModal;
