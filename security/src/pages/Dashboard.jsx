import React from 'react';
import { useEffect, useState, useRef } from 'react';
import axios from '../utils/axiosInstance';
import { toast, ToastContainer } from 'react-toastify';
import { useLocation } from 'react-router-dom';
import ReportCard from '../components/ReportCard';
import FloatingCreateButton from '../components/FloatingCreateButton';
import LoadingSpinner from '../components/LoadingSpinner';
import { currentTheme } from '../utils/cabangTheme';
import Header from '../components/Header';
import 'react-toastify/dist/ReactToastify.css';
import '../styles/toastStyles.css';

const Dashboard = () => {
  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(true);
  const id_user = localStorage.getItem('id_user');
  const id_cabang = localStorage.getItem('id_cabang');
  const mainRef = useRef(null);
  const theme = currentTheme();
  const location = useLocation();

  const fetchLaporan = async () => {
    setLoading(true);
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    try {
      const res = await axios.get(`http://localhost:5000/api/laporan/dashboard/${id_user}/${id_cabang}`);
      setLaporan(res.data);
    } catch (err) {
      console.error('Gagal fetch laporan:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id_laporan) => {
    try {
      const id_user = localStorage.getItem('id_user');
      await axios.delete(`http://localhost:5000/api/laporan/${id_laporan}/${id_user}`);
      fetchLaporan();
      toast.success('Laporan berhasil dihapus', {
        style: { backgroundColor: '#4f46e5', color: 'white' },
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal hapus laporan', {
        style: { backgroundColor: '#dc2626', color: 'white' },
      });
    }
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  useEffect(() => {
    if (location.state?.refresh) {
      fetchLaporan();
    }
  }, [location.state]);

  return (
    <>
      <Header />
      <main ref={mainRef} className="mx-auto max-w-2xl overflow-auto px-4 pb-32 pt-20 max-h-screen">
        <section className={`mb-6 rounded-2xl p-5 text-white shadow-lg ${theme.solid} ${theme.shadow}`}>
          <p className="text-sm text-indigo-100">Selamat bertugas,</p>
          <h1 className="mt-0.5 text-xl font-semibold tracking-tight">{localStorage.getItem('nama_user') || '-'}</h1>
          <p className="mt-1 text-xs text-indigo-100">{localStorage.getItem('nama_cabang') || '-'}</p>
          <div className="mt-4 inline-flex items-baseline gap-2 rounded-xl bg-white/15 px-4 py-2">
            <span className="text-2xl font-bold">{loading ? '–' : laporan.length}</span>
            <span className="text-xs text-indigo-50">laporan hari ini</span>
          </div>
        </section>

        {loading ? (
          <LoadingSpinner />
        ) : laporan.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            Belum ada laporan hari ini.
          </div>
        ) : (
          laporan.map((lapor) => (
            <ReportCard
              key={lapor.id_laporan}
              id_laporan={lapor.id_laporan}
              name={lapor.nama_user}
              nip={lapor.nip}
              location={lapor.nama_cabang}
              message={lapor.deskripsi_laporan}
              time={lapor.waktu_laporan}
              date={lapor.tanggal_laporan}
              foto={lapor.foto}
              jenis={lapor.jenis_laporan}
              judul={lapor.judul_laporan}
              cuaca={lapor.kondisi_cuaca}
              canDelete={lapor.canDelete}
              onDelete={() => handleDelete(lapor.id_laporan)}
              onUpdate={fetchLaporan}
            />
          ))
        )}
        <FloatingCreateButton />
      </main>
      <ToastContainer position="top-center" />
    </>
  );
};

export default Dashboard;
