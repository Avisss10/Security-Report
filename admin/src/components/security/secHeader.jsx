import React, { useState } from 'react';
import { BiPlus } from 'react-icons/bi';
import AddSecurityModal from './secAdd';
import { ui } from '../../styles/ui';

const SecHeader = ({ onAddSecurity }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className={ui.pageHeader}>
      <div>
        <h2 className={ui.pageTitle}>Security</h2>
        <p className="mt-1 text-sm text-slate-500">Kelola akun petugas security</p>
      </div>
      <button className={ui.btnPrimary} onClick={openModal}>
        <BiPlus className="text-lg" />
        Tambah Security
      </button>

      <AddSecurityModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onAddSecurity={onAddSecurity}
      />
    </div>
  );
};

export default SecHeader;
