import React, { useState } from 'react';
import { BiPlus } from 'react-icons/bi';
import AddCabangModal from './cabAdd';
import { ui } from '../../styles/ui';

const CabHeader = ({ onAddCabang }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className={ui.pageHeader}>
      <div>
        <h2 className={ui.pageTitle}>Cabang</h2>
        <p className="mt-1 text-sm text-slate-500">Kelola data cabang dan alamatnya</p>
      </div>
      <button className={ui.btnPrimary} onClick={openModal}>
        <BiPlus className="text-lg" />
        Add Cabang
      </button>

      {/* Modal */}
      <AddCabangModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onAddCabang={onAddCabang}
      />
    </div>
  );
};

export default CabHeader;
