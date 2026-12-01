import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ImagePlus, Shield } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import axios from '../utils/axiosInstance';
import '../styles/toastStyles.css';
import { currentTheme } from '../utils/cabangTheme';

const JENIS_OPTIONS = ['Luar Gedung', 'Dalam Gedung', 'Serah Terima', 'Kegiatan', 'Lain'];

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20';

const CreateReport = () => {
  const navigate = useNavigate();
  const theme = currentTheme();

  const [jenis, setJenis] = useState('');
  const [judul, setJudul] = useState('');
  const [cuaca, setCuaca] = useState('');
  const [message, setMessage] = useState('');
  const [images, setImages] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [showReview, setShowReview] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 5) {
      toast.error('Maksimal upload 5 foto');
      return;
    }
    setImages(prev => [...prev, ...files.map(file => URL.createObjectURL(file))]);
    setImageFiles(prev => [...prev, ...files]);
  };

  const handleSubmit = async () => {
    const id_user = localStorage.getItem('id_user');
    const id_cabang = localStorage.getItem('id_cabang');

    if (!id_user || !id_cabang) {
      toast.error('User belum login!');
      return;
    }

    if (!jenis || !judul || !cuaca || !message) {
      toast.error('Semua field wajib diisi!');
      return;
    }

    const formData = new FormData();
    formData.append('id_user', id_user);
    formData.append('id_cabang', id_cabang);
    formData.append('jenis_laporan', jenis);
    formData.append('judul_laporan', judul);
    formData.append('kondisi_cuaca', cuaca);
    formData.append('deskripsi_laporan', message);
    imageFiles.forEach(file => formData.append('foto', file)); // ✅ multiple

    try {
      await axios.post('http://localhost:5000/api/laporan', formData);
      toast.success('Laporan berhasil dikirim!');
      setTimeout(() => {
        navigate('/dashboard', { state: { refresh: true } });
      }, 500);
    } catch (err) {
      console.error('Upload error:', err);
      toast.error('Gagal mengirim laporan: ' + err.message);
    }
  };

  const openReview = () => {
    if (!jenis || !judul || !cuaca || !message) {
      toast.error('Semua field wajib diisi!');
      return;
    }
    setShowReview(true);
  };

  const closeReview = () => {
    setShowReview(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 pb-10 pt-6">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${theme.solid}`}>
              <Shield className="h-4 w-4 text-white" />
            </div>
            <div className="text-xs font-semibold leading-tight tracking-widest text-slate-900">
              SECURITY REPORT
            </div>
          </div>

          <div className="flex gap-2">
            <button
              className="rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </button>
            <button
              className={`rounded-lg px-4 py-1.5 text-sm font-medium text-white ${theme.solid} ${theme.hover}`}
              onClick={openReview}
            >
              Review
            </button>
          </div>
        </div>
        <ToastContainer position="top-center" />

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Laporan Baru</h2>

          <div className="space-y-4">
            {/* Jenis */}
            <select value={jenis} onChange={(e) => setJenis(e.target.value)} className={inputClass}>
              <option value="">Jenis</option>
              {JENIS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>

            {/* Judul */}
            <input
              type="text"
              placeholder="Judul Laporan"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className={inputClass}
            />

            {/* Cuaca */}
            <input
              type="text"
              placeholder="Kondisi Cuaca"
              value={cuaca}
              onChange={(e) => setCuaca(e.target.value)}
              className={inputClass}
            />

            {/* Deskripsi */}
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Deskripsi Laporan"
              className={`${inputClass} h-32 resize-none`}
            />

            {/* Gambar */}
            <label
              htmlFor="image-upload"
              className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-slate-300 bg-slate-50 py-6 text-slate-500 transition hover:bg-slate-100"
            >
              <ImagePlus className="h-6 w-6" />
              <span className="text-sm font-medium text-slate-700">
                {images.length === 0 ? 'Masukkan Foto' : 'Tambah Foto'}
              </span>
              <span className="text-xs text-slate-400">Maks. 5 foto</span>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>

            {/* Preview thumbnails */}
            {images.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {images.map((src, index) => (
                  <div key={index} className="relative h-20 w-20">
                    <img src={src} alt={`preview-${index}`} className="h-full w-full rounded-lg object-cover" />
                    <button
                      type="button"
                      onClick={() => {
                        const newImages = images.filter((_, i) => i !== index);
                        const newImageFiles = imageFiles.filter((_, i) => i !== index);
                        setImages(newImages);
                        setImageFiles(newImageFiles);
                      }}
                      className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white shadow"
                      title="Remove"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Review Popup */}
        {showReview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">Tinjau Laporan</h2>

              {images.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {images.map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt={`review-${index}`}
                      className="h-16 w-16 cursor-pointer rounded-lg object-cover"
                      onClick={() => setModalImage(src)}
                    />
                  ))}
                </div>
              )}

              <dl className="mb-4 space-y-2 text-sm">
                <div className="flex gap-2"><dt className="w-16 shrink-0 font-medium text-slate-900">Jenis</dt><dd className="text-slate-700">{jenis}</dd></div>
                <div className="flex gap-2"><dt className="w-16 shrink-0 font-medium text-slate-900">Judul</dt><dd className="text-slate-700">{judul}</dd></div>
                <div className="flex gap-2"><dt className="w-16 shrink-0 font-medium text-slate-900">Cuaca</dt><dd className="text-slate-700">{cuaca}</dd></div>
              </dl>
              <div className="mb-5 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                {message}
              </div>

              <div className="flex justify-end gap-3">
                <button
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  onClick={closeReview}
                >
                  Edit
                </button>
                <button
                  className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${theme.solid} ${theme.hover}`}
                  onClick={() => {
                    closeReview();
                    handleSubmit();
                  }}
                >
                  Kirim
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Image Modal Popup */}
        {modalImage && ReactDOM.createPortal(
          <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/90 p-4"
            onClick={() => setModalImage(null)}
          >
            <img src={modalImage} alt="modal" className="max-h-[70vh] max-w-full rounded-lg" />
          </div>,
          document.body
        )}
      </div>
    </div>
  );
};

export default CreateReport;
