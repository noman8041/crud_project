import Attendance from '../models/Attendance.js';

// @desc    Get all attendance records
// @route   GET /api/attendance
// @access  Private (Admin, HR)
const getAttendances = async (req, res) => {
  try {
    const attendances = await Attendance.find({})
      .populate('employee', 'name email')
      .sort({ date: -1 });
    res.json(attendances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get attendance for a specific employee
// @route   GET /api/attendance/employee/:id
// @access  Private
const getAttendanceByEmployee = async (req, res) => {
  try {
    const attendances = await Attendance.find({ employee: req.params.id })
      .sort({ date: -1 });
    res.json(attendances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Check-in for attendance
// @route   POST /api/attendance/checkin
// @access  Private
const checkIn = async (req, res) => {
  const { date } = req.body;
  const employeeId = req.user._id;

  try {
    // Check if attendance already exists for today
    let attendance = await Attendance.findOne({ employee: employeeId, date });

    if (attendance) {
      return res.status(400).json({ message: 'Already checked in for today' });
    }

    // Create new attendance record
    attendance = await Attendance.create({
      employee: employeeId,
      date,
      checkIn: new Date(),
      status: 'Present',
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Check-out for attendance
// @route   PUT /api/attendance/checkout
// @access  Private
const checkOut = async (req, res) => {
  const { date } = req.body;
  const employeeId = req.user._id;

  try {
    const attendance = await Attendance.findOne({ employee: employeeId, date });

    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }

    if (attendance.checkOut) {
      return res.status(400).json({ message: 'Already checked out' });
    }

    attendance.checkOut = new Date();
    await attendance.save();

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create attendance record (for Admin/HR)
// @route   POST /api/attendance
// @access  Private (Admin, HR)
const createAttendance = async (req, res) => {
  const { employee, date, checkIn, checkOut, status } = req.body;

  try {
    const attendance = await Attendance.create({
      employee,
      date,
      checkIn,
      checkOut,
      status,
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update attendance record
// @route   PUT /api/attendance/:id
// @access  Private (Admin, HR)
const updateAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);
    if (attendance) {
      attendance.checkIn = req.body.checkIn || attendance.checkIn;
      attendance.checkOut = req.body.checkOut || attendance.checkOut;
      attendance.status = req.body.status || attendance.status;

      const updatedAttendance = await attendance.save();
      res.json(updatedAttendance);
    } else {
      res.status(404).json({ message: 'Attendance record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete attendance record
// @route   DELETE /api/attendance/:id
// @access  Private (Admin, HR)
const deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);
    if (attendance) {
      await attendance.remove();
      res.json({ message: 'Attendance record removed' });
    } else {
      res.status(404).json({ message: 'Attendance record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  getAttendances,
  getAttendanceByEmployee,
  checkIn,
  checkOut,
  createAttendance,
  updateAttendance,
  deleteAttendance,
};