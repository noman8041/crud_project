import express from 'express';
import {
  getAttendances,
  getAttendanceByEmployee,
  checkIn,
  checkOut,
  createAttendance,
  updateAttendance,
  deleteAttendance,
} from '../controllers/attendanceController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = express.Router();

// Employee routes
router.post('/checkin', protect, checkIn);
router.put('/checkout', protect, checkOut);
router.get('/employee/:id', protect, getAttendanceByEmployee);

// Admin/HR routes
router.get('/', protect, authorize('Admin', 'HR'), getAttendances);
router.post('/', protect, authorize('Admin', 'HR'), createAttendance);
router.put('/:id', protect, authorize('Admin', 'HR'), updateAttendance);
router.delete('/:id', protect, authorize('Admin', 'HR'), deleteAttendance);

export default router;