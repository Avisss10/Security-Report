import db from '../config/db.js';
import { hashPassword, verifyPassword } from '../utils/password.js';

// Level admin: 1 = admin biasa, 3 = super admin. Hanya super admin yang mengelola admin lain.
const ADMIN_LEVELS = [1, 3];
const SUPER_ADMIN = 3;

const isAdminLevel = (level) => ADMIN_LEVELS.includes(Number(level));

const countAdmins = async () => {
  const [[{ n }]] = await db.query('SELECT COUNT(*) AS n FROM user WHERE id_level IN (?)', [ADMIN_LEVELS]);
  return n;
};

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
  if (isAdminLevel(id_level) && req.user.id_level !== SUPER_ADMIN) {
    return res.status(403).json({ message: 'Hanya Super Admin yang bisa menambah admin' });
  }
  if (Number(id_level) === 1 && !id_cabang) {
    return res.status(400).json({ message: 'Admin harus memiliki cabang' });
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
  const self = Number(id) === req.user.id_user;
  const superAdmin = req.user.id_level === SUPER_ADMIN;

  // Password hanya diganti jika diisi; kosong = password lama tetap
  const sets = ['nip = ?', 'nama_user = ?', 'id_level = ?', 'id_cabang = ?'];
  const params = [nip, nama_user, id_level, id_cabang];
  if (password) {
    sets.push('password = ?');
    params.push(await hashPassword(password));
  }
  params.push(id);

  try {
    const [[target]] = await db.query('SELECT id_level FROM user WHERE id_user = ?', [id]);
    if (!target) return res.status(404).json({ message: 'User tidak ditemukan' });

    // Mengubah admin lain, atau menjadikan user sebagai admin, hanya boleh oleh super admin
    if ((isAdminLevel(target.id_level) || isAdminLevel(id_level)) && !self && !superAdmin) {
      return res.status(403).json({ message: 'Hanya Super Admin yang bisa mengubah admin lain' });
    }
    // Peran admin tidak bisa diturunkan; admin hanya diatur cabangnya
    if (isAdminLevel(target.id_level) && !isAdminLevel(id_level)) {
      return res.status(400).json({ message: 'Peran admin tidak bisa diubah menjadi Security' });
    }
    if (Number(id_level) === 1 && !id_cabang) {
      return res.status(400).json({ message: 'Admin harus memiliki cabang' });
    }

    await db.query(`UPDATE user SET ${sets.join(', ')} WHERE id_user = ?`, params);
    res.json({ message: 'User berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT: ganti password user yang sedang login
export const changePassword = async (req, res) => {
  const { current_password, new_password } = req.body;

  if (!current_password || typeof new_password !== 'string' || new_password.length < 6) {
    return res.status(400).json({ message: 'Password baru minimal 6 karakter' });
  }

  try {
    const [[user]] = await db.query('SELECT password FROM user WHERE id_user = ?', [req.user.id_user]);
    // 400, bukan 401: axiosInstance menganggap 401 sebagai sesi habis dan langsung logout
    if (!user || !(await verifyPassword(current_password, user.password))) {
      return res.status(400).json({ message: 'Password lama salah' });
    }

    await db.query('UPDATE user SET password = ? WHERE id_user = ?', [await hashPassword(new_password), req.user.id_user]);
    res.json({ message: 'Password berhasil diubah' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE: hapus user
export const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    if (Number(id) === req.user.id_user) {
      return res.status(400).json({ message: 'Tidak bisa menghapus akun sendiri' });
    }
    const [[target]] = await db.query('SELECT id_level FROM user WHERE id_user = ?', [id]);
    if (target && isAdminLevel(target.id_level)) {
      if (req.user.id_level !== SUPER_ADMIN) {
        return res.status(403).json({ message: 'Hanya Super Admin yang bisa menghapus admin' });
      }
      if (await countAdmins() <= 1) {
        return res.status(400).json({ message: 'Minimal harus ada satu admin' });
      }
    }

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
