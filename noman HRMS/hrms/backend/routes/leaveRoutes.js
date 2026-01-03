import express from 'express';
import {
  getLeaves,
  getLeavesByEmployee,
  createLeave,
  updateLeave,
  deleteLeave,
} from '../controllers/leaveController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = express.Router();

// Employee routes
router.get('/employee/:id', protect, getLeavesByEmployee);
router.post('/', protect, createLeave);

// Admin/HR routes
router.get('/', protect, authorize('Admin', 'HR'), getLeaves);
router.put('/:id', protect, authorize('Admin', 'HR'), updateLeave);
router.delete('/:id', protect, authorize('Admin', 'HR'), deleteLeave);

export default router;