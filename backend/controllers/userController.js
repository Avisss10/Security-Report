import db from '../config/db.js';
import { hashPassword } from '../utils/password.js';

// GET semua user (bisa filter ?level=Security). Password (hash) tidak pernah dikirim ke client.
export const getAllUsers = async (req, res) => {
  const levelFilter = req.query.level;

  let query = `
    SELECT u.id_user, u.nip, u.nama_user, u.id_level, l.nama_level,
           u.id_cabang, c.nama_cabang
    FROM user u
    JOIN level_user l ON u.id_level = l.id_level
    LEFT JOIN cabang c ON u.id_cabang = c.id_cabang
  `;

  const params = [];

  if (levelFilter) {
    query += ' WHERE l.nama_level = ?';
    params.push(levelFilter);
  }

  try {
    const [results] = await db.query(query, params);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST: tambah user
export const createUser = async (req, res) => {
  const { nip, nama_user, password, id_level, id_cabang } = req.body;

  if (!password) {
    return res.status(400).json({ message: 'Password wajib diisi' });
  }

  const query = `
    INSERT INTO user (nip, nama_user, password, id_level, id_cabang)
    VALUES (?, ?, ?, ?, ?)
  `;

  try {
    const [result] = await db.query(query, [nip, nama_user, await hashPassword(password), id_level, id_cabang]);
    res.status(201).json({ message: 'User berhasil ditambahkan', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT: update user
export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { nip, nama_user, password, id_level, id_cabang } = req.body;

  // Password hanya diganti jika diisi; kosong = password lama tetap
  const sets = ['nip = ?', 'nama_user = ?', 'id_level = ?', 'id_cabang = ?'];
  const params = [nip, nama_user, id_level, id_cabang];
  if (password) {
    sets.push('password = ?');
    params.push(await hashPassword(password));
  }
  params.push(id);

  try {
    await db.query(`UPDATE user SET ${sets.join(', ')} WHERE id_user = ?`, params);
    res.json({ message: 'User berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE: hapus user
export const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query('DELETE FROM user WHERE id_user = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }
    res.json({ message: 'User berhasil dihapus' });
  } catch (err) {
    console.error('Error saat delete user:', err); // log error
    res.status(500).json({ error: err.message });
  }
};
