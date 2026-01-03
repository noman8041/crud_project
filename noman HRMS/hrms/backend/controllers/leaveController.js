import Leave from '../models/Leave.js';

// @desc    Get all leave requests
// @route   GET /api/leaves
// @access  Private (Admin, HR)
const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({})
      .populate('employee', 'name email')
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get leave requests for a specific employee
// @route   GET /api/leaves/employee/:id
// @access  Private
const getLeavesByEmployee = async (req, res) => {
  try {
    const leaves = await Leave.find({ employee: req.params.id })
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a leave request
// @route   POST /api/leaves
// @access  Private
const createLeave = async (req, res) => {
  const { startDate, endDate, reason } = req.body;
  const employeeId = req.user._id;

  try {
    const leave = await Leave.create({
      employee: employeeId,
      startDate,
      endDate,
      reason,
    });

    res.status(201).json(leave);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update leave request (approve/reject)
// @route   PUT /api/leaves/:id
// @access  Private (Admin, HR)
const updateLeave = async (req, res) => {
  const { status } = req.body;

  try {
    const leave = await Leave.findById(req.params.id);
    if (leave) {
      leave.status = status;
      leave.approvedBy = req.user._id;

      const updatedLeave = await leave.save();
      res.json(updatedLeave);
    } else {
      res.status(404).json({ message: 'Leave request not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete leave request
// @route   DELETE /api/leaves/:id
// @access  Private (Admin, HR or the employee who created it)
const deleteLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (leave) {
      // Allow deletion by Admin/HR or the employee who created it
      if (req.user.role === 'Admin' || req.user.role === 'HR' || leave.employee.toString() === req.user._id.toString()) {
        await leave.remove();
        res.json({ message: 'Leave request removed' });
      } else {
        res.status(403).json({ message: 'Not authorized to delete this leave request' });
      }
    } else {
      res.status(404).json({ message: 'Leave request not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  getLeaves,
  getLeavesByEmployee,
  createLeave,
  updateLeave,
  deleteLeave,
};