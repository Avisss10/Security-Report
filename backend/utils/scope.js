import db from '../config/db.js';

const SUPER_ADMIN = 3;

// Cabang yang boleh dilihat user. Dibaca dari DB (bukan token) agar perubahan cabang langsung berlaku.
// Super admin melihat semua cabang. Admin dan petugas hanya cabangnya sendiri.
export const getScope = async (req) => {
  const [[u]] = await db.query('SELECT id_level, id_cabang FROM user WHERE id_user = ?', [req.user.id_user]);
  if (u?.id_level === SUPER_ADMIN) return { all: true };
  return { all: false, id_cabang: u?.id_cabang ?? null };
};

// Potongan WHERE untuk query laporan. Cabang null = tidak ada data yang cocok.
export const scopeSql = (scope, column = 'l.id_cabang') =>
  scope.all ? { sql: '', params: [] } : { sql: ` AND ${column} = ?`, params: [scope.id_cabang] };
