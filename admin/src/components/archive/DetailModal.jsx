import React, { useState } from 'react';
import ConfirmModal from '../delConfirm.jsx';
import profileImage from '../../img/profile.jpeg';
import { ui, jenisColor, cuacaColor } from '../../styles/ui';

const neutralBadge = 'bg-slate-100 text-slate-600';

const Field = ({ label, children }) => (
  <div className="space-y-1">
    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
    <div className="text-sm text-slate-900">{children}</div>
  </div>
);

const DetailModal = ({ isOpen, laporan, onClose, onDelete }) => {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  if (!isOpen || !laporan) return null;

  const formatTanggal = (isoDate) => {
    const d = new Date(isoDate);
    return d.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatJam = (jamString) => {
    if (!jamString) return '-';
    const [hour, minute] = jamString.split(':');
    return `${hour}:${minute} WIB`;
  };

  const handleDelete = () => setIsConfirmOpen(true);
  const handleCancel = () => setIsConfirmOpen(false);
  const handleConfirm = () => {
    onDelete && onDelete(laporan.id_laporan);
    setIsConfirmOpen(false);
    onClose();
  };

  return (
    <div className={ui.overlay} onClick={onClose}>
      <div className={`${ui.modal} max-w-2xl`} onClick={(e) => e.stopPropagation()}>
        <div className={ui.modalHeader}>
          <h2 className={ui.modalTitle}>Detail Laporan</h2>
          <button className={ui.closeBtn} onClick={onClose} aria-label="Tutup">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">
          {/* User Info */}
          <div className="flex items-center gap-4">
            <img src={profileImage} alt="Profile" className="h-14 w-14 rounded-full object-cover" />
            <div>
              <h3 className="text-base font-semibold text-slate-900">{laporan.nama_user}</h3>
              <p className="text-sm text-slate-500">NIP: {laporan.nip}</p>
              <p className="text-sm text-slate-500">Cabang: {laporan.nama_cabang}</p>
            </div>
          </div>

          {/* Report Details */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-lg bg-slate-50 p-4">
            <Field label="ID Laporan">{laporan.id_laporan}</Field>
            <Field label="Jenis Laporan">
              <span className={`${ui.badge} ${jenisColor[laporan.jenis_laporan?.toLowerCase()] || neutralBadge}`}>
                {laporan.jenis_laporan}
              </span>
            </Field>
            <Field label="Judul">{laporan.judul_laporan}</Field>
            <Field label="Cuaca">
              <span className={`${ui.badge} ${cuacaColor[laporan.kondisi_cuaca?.toLowerCase()] || neutralBadge}`}>
                {laporan.kondisi_cuaca}
              </span>
            </Field>
            <Field label="Tanggal">{formatTanggal(laporan.tanggal_laporan)}</Field>
            <Field label="Waktu">{formatJam(laporan.waktu_laporan)}</Field>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Deskripsi</p>
            <div className="whitespace-pre-line rounded-lg border border-slate-200 p-4 text-sm leading-relaxed text-slate-700">
              {laporan.deskripsi_laporan || 'Tidak ada deskripsi'}
            </div>
          </div>

          {/* Photos */}
          {laporan.foto_list && laporan.foto_list.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Foto Laporan ({laporan.foto_list.length})
              </p>
              <div className="grid grid-cols-3 gap-3">
                {laporan.foto_list.map((foto, index) => (
                  <img
                    key={index}
                    src={`http://localhost:5000/uploads/${foto}`}
                    alt={`Foto ${index + 1}`}
                    onClick={() => window.open(`http://localhost:5000/uploads/${foto}`, '_blank')}
                    className="h-24 w-full cursor-pointer rounded-lg object-cover transition hover:opacity-90"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={ui.modalFooter}>
          <button className={ui.btnDanger} onClick={handleDelete}>
            Delete
          </button>
          <button className={ui.btnSecondary} onClick={onClose}>
            Tutup
          </button>
        </div>

        <ConfirmModal
          isOpen={isConfirmOpen}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          message={
            <>
              Yakin ingin menghapus laporan ini?<br />
              <span className="text-xs text-slate-500">
                ID Laporan: <b>{laporan.id_laporan}</b>
              </span>
            </>
          }
        />
      </div>
    </div>
  );
};

export default DetailModal;
