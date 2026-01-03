import express from 'express';
import {
  registerUser,
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = express.Router();

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes
router.get('/', protect, authorize('Admin', 'HR'), getUsers);
router.get('/:id', protect, getUserById);
router.put('/:id', protect, authorize('Admin', 'HR'), updateUser);
router.delete('/:id', protect, authorize('Admin'), deleteUser);

export default router;