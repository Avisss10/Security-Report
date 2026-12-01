import React, { useState } from 'react';
import { ui } from '../../styles/ui';

const AddCabangModal = ({ isOpen, onClose, onAddCabang }) => {
  const [formData, setFormData] = useState({
    namaCabang: '',
    alamatCabang: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCabang = {
      nama_cabang: formData.namaCabang,
      alamat_cabang: formData.alamatCabang,
    };

    onAddCabang(newCabang); // kirim ke parent (CabHeader -> CabContent)
    setFormData({ namaCabang: '', alamatCabang: '' }); // reset form
    onClose(); // tutup modal
  };

  if (!isOpen) return null;

  return (
    <div className={ui.overlay}>
      <div className={ui.modal}>
        <div className={ui.modalHeader}>
          <h2 className={ui.modalTitle}>Add New Cabang</h2>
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
            <button type="submit" className={ui.btnPrimary}>Add Cabang</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCabangModal;
