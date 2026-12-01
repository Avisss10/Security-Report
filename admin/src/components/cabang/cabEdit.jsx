import React, { useState, useEffect } from 'react';
import { ui } from '../../styles/ui';

const EditCabangModal = ({ isOpen, onClose, cabangData, onUpdateCabang }) => {
  const [formData, setFormData] = useState({
    id: '',
    namaCabang: '',
    alamatCabang: '',
  });

  useEffect(() => {
    if (cabangData) {
      setFormData({
        id: cabangData.id,
        namaCabang: cabangData.namaCabang,
        alamatCabang: cabangData.alamatCabang,
      });
    }
  }, [cabangData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Ubah ke format yang backend butuh
    const payload = {
      id: formData.id,
      namaCabang: formData.namaCabang,
      alamatCabang: formData.alamatCabang,
    };

    onUpdateCabang(payload); // dikirim ke CabContent
  };

  if (!isOpen) return null;

  return (
    <div className={ui.overlay}>
      <div className={ui.modal}>
        <div className={ui.modalHeader}>
          <h2 className={ui.modalTitle}>Edit Cabang</h2>
          <button className={ui.closeBtn} onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={ui.modalBody}>
            <div>
              <label htmlFor="namaCabang" className={ui.label}>Nama Cabang</label>
              <input
                type="text"
                id="namaCabang"
                name="namaCabang"
                value={formData.namaCabang}
                onChange={handleChange}
                required
                placeholder="Contoh: Jakarta Timur"
                className={ui.input}
              />
            </div>

            <div>
              <label htmlFor="alamatCabang" className={ui.label}>Alamat Cabang</label>
              <textarea
                id="alamatCabang"
                name="alamatCabang"
                value={formData.alamatCabang}
                onChange={handleChange}
                required
                rows="3"
                placeholder="Contoh: Jl. Panti, no 57 Jakarta Timur"
                className={ui.input}
              ></textarea>
            </div>
          </div>

          <div className={ui.modalFooter}>
            <button type="button" className={ui.btnSecondary} onClick={onClose}>Cancel</button>
            <button type="submit" className={ui.btnPrimary}>Update Cabang</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCabangModal;
