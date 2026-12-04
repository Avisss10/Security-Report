import express from 'express';
import * as userController from '../controllers/userController.js';
import { verifyToken, checkRole } from '../middleware/authJwt.js';

const router = express.Router();

// Admin (1) dan super admin (3) boleh memakai endpoint user; aturan per aksi ada di controller
router.use(verifyToken, checkRole([1, 3]));

// CRUD User
router.get('/', userController.getAllUsers);
router.post('/', userController.createUser);
router.put('/me/password', userController.changePassword);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;
