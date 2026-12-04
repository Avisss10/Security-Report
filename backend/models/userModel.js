import pool from '../config/db.js';

export const setPasswordHash = async (id_user, hash) => {
  await pool.query('UPDATE user SET password = ? WHERE id_user = ?', [hash, id_user]);
};

export const findUserByNip = async (nip) => {
  const [rows] = await pool.query(
    `SELECT u.*, c.nama_cabang FROM user u
     LEFT JOIN cabang c ON u.id_cabang = c.id_cabang
     WHERE u.nip = ?`,
    [nip]
  );
  return rows[0];
};
