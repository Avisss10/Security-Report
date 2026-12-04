import express from 'express';
import {
  getAllLaporan,
  getDashboardLaporan,
  getLaporanById,
  getJenisLaporan,
  getRecentArsip,
  createLaporan,
  updateLaporan,
  deleteLaporan,
  deleteLaporanAdmin,
  deleteFoto,
  tambahFotoLaporan,
  getTodayLaporan
} from '../controllers/laporanController.js';

import { uploadMultiple } from '../middleware/multerConfig.js';
import uploadSingle from '../middleware/uploadFoto.js';
import { verifyToken, checkRole } from '../middleware/authJwt.js';

const router = express.Router();

// Proteksi endpoint laporan. Endpoint [Admin] hanya untuk admin (1) dan super admin (3).
router.use(verifyToken);
const adminOnly = checkRole([1, 3]);

// 🟣 [Mobile] Hapus satu foto 
router.delete('/foto/:id', deleteFoto);

// 🟣 [Mobile] Dashboard Laporan Hari Ini
router.get('/dashboard/:id_user/:id_cabang', getDashboardLaporan);

// 🟣 [Admin] Laporan Hari Ini (Today)
router.get('/today', adminOnly, getTodayLaporan);

// 🟣 [Admin] Semua Laporan
router.get('/', adminOnly, getAllLaporan);

// 🟣 [Admin] Arsip + Filter + Jenis
router.get('/arsip', adminOnly, getRecentArsip);
router.get('/jenis-laporan', adminOnly, getJenisLaporan);

// 🟣 [Admin + Mobile] Ambil Detail Laporan
router.get('/:id', getLaporanById);

// 🟣 [Mobile] Buat Laporan (upload multiple foto)
router.post('/', uploadMultiple, createLaporan);

// 🟣 [Admin] Tambah Foto ke laporan tertentu (upload single)
router.post('/:id/foto', adminOnly, uploadSingle.single('foto'), tambahFotoLaporan);

// 🟣 [Mobile] Tambah Foto (tanpa ID di param)
router.post('/foto', uploadMultiple, tambahFotoLaporan);

// 🟣 [Mobile] Update Laporan milik user
router.put('/:id', updateLaporan);

// 🟣 [Mobile] Hapus laporan jika milik user
router.delete('/:id_laporan/:id_user', deleteLaporan);

// 🟣 [Admin] Hapus laporan langsung (tanpa cek user)
router.delete('/:id', adminOnly, deleteLaporanAdmin);

export default router;