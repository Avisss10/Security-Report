import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { BiPencil, BiTrash } from 'react-icons/bi';
import { ui } from '../../styles/ui';
import EditCabangModal from './cabEdit';
import DelConfirm from '../delConfirm';
import axios from '../../utils/axiosInstance';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CabContent = forwardRef ((props, ref) => {
  const [cabangData, setCabangData] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [cabangToEdit, setCabangToEdit] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [cabangToDelete, setCabangToDelete] = useState(null);

  // Fetch semua data cabang
  const fetchCabangData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/cabang');
      const formatted = res.data.map((c) => ({
        id: c.id_cabang,
        namaCabang: c.nama_cabang,
        alamatCabang: c.alamat_cabang,
      }));
      setCabangData(formatted);
    } catch (err) {
      console.error('Gagal fetch data cabang:', err);
      toast.error('Gagal fetch data cabang');
    }
  };


  useEffect(() => {
    fetchCabangData();
  }, []);

  // Tambah cabang
  const handleAddCabang = async (newCabang) => {
    try {
      await axios.post('http://localhost:5000/api/cabang', {
        nama_cabang: newCabang.nama_cabang,
        alamat_cabang: newCabang.alamat_cabang,
      });
      fetchCabangData(); // refresh list setelah tambah
      toast.success('Cabang berhasil ditambahkan');
    } catch (err) {
      console.error('Gagal tambah cabang:', err);
      if (err.response) {
        toast.error('Gagal menambahkan cabang: ' + JSON.stringify(err.response.data));
      } else {
        toast.error('Gagal menambahkan cabang: ' + err.message);
      }
    }
  };
  useImperativeHandle(ref, () => ({
    handleAddCabang,
  }));

  // Update cabang
  const handleUpdateCabang = async (updatedCabang) => {
    try {
      await axios.put(`http://localhost:5000/api/cabang/${updatedCabang.id}`, {
        nama_cabang: updatedCabang.namaCabang,
        alamat_cabang: updatedCabang.alamatCabang,
      });
      fetchCabangData();
      handleCloseEditModal();
      toast.success('Cabang berhasil diupdate');
    } catch (err) {
      console.error('Gagal update cabang:', err);
      if (err.response) {
        toast.error('Gagal mengupdate cabang: ' + JSON.stringify(err.response.data));
      } else {
        toast.error('Gagal mengupdate cabang: ' + err.message);
      }
    }
  };

  const handleOpenEditModal = (cabang) => {
    setCabangToEdit(cabang);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setCabangToEdit(null);
  };

  const handleOpenDeleteModal = (cabang) => {
    setCabangToDelete(cabang);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setCabangToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!cabangToDelete) return;
    try {
      await axios.delete(`http://localhost:5000/api/cabang/${cabangToDelete.id}`);
      fetchCabangData();
      toast.success('Cabang berhasil dihapus');
    } catch (err) {
      console.error('Gagal menghapus cabang:', err);
      if (err.response) {
        toast.error('Gagal menghapus cabang: ' + JSON.stringify(err.response.data));
      } else {
        toast.error('Gagal menghapus cabang: ' + err.message);
      }
    } finally {
      handleCloseDeleteModal();
    }
  };

  return (
    <>
      <div className={ui.card}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className={ui.th}>ID</th>
                <th className={ui.th}>Nama Cabang</th>
                <th className={ui.th}>Alamat Cabang</th>
                <th className={ui.th}>Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {cabangData.map((cabang) => (
                <tr key={cabang.id} className="hover:bg-slate-50">
                  <td className={ui.td}>{cabang.id}</td>
                  <td className={`${ui.td} font-medium text-slate-900`}>{cabang.namaCabang}</td>
                  <td className={`${ui.td} max-w-md`}>{cabang.alamatCabang}</td>
                  <td className={ui.td}>
                    <div className="flex gap-1">
                      <button
                        className={ui.btnGhost}
                        onClick={() => handleOpenEditModal(cabang)}
                      >
                        <BiPencil /> Edit
                      </button>
                      <button
                        className={ui.btnGhostDanger}
                        onClick={() => handleOpenDeleteModal(cabang)}
                      >
                        <BiTrash /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Edit */}
      <EditCabangModal
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        cabangData={cabangToEdit}
        onUpdateCabang={handleUpdateCabang}
      />

      {/* Modal Delete */}
      <DelConfirm
        isOpen={isDeleteModalOpen}
        message={`Apakah Anda yakin ingin menghapus cabang "${cabangToDelete?.namaCabang}"?`}
        onCancel={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
      />
      <ToastContainer position="top-center" />
    </>
  );
});

export default CabContent;
