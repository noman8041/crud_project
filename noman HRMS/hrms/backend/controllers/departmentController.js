import Department from '../models/Department.js';
import User from '../models/User.js';

// @desc    Get all departments
// @route   GET /api/departments
// @access  Private
const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find({})
      .populate('manager', 'name email')
      .populate('employees', 'name email');
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get department by ID
// @route   GET /api/departments/:id
// @access  Private
const getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id)
      .populate('manager', 'name email')
      .populate('employees', 'name email');
    if (department) {
      res.json(department);
    } else {
      res.status(404).json({ message: 'Department not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a department
// @route   POST /api/departments
// @access  Private (Admin)
const createDepartment = async (req, res) => {
  const { name, description, manager } = req.body;

  try {
    // Check if department already exists
    const departmentExists = await Department.findOne({ name });
    if (departmentExists) {
      return res.status(400).json({ message: 'Department already exists' });
    }

    // Create new department
    const department = await Department.create({
      name,
      description,
      manager,
    });

    res.status(201).json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update department
// @route   PUT /api/departments/:id
// @access  Private (Admin)
const updateDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (department) {
      department.name = req.body.name || department.name;
      department.description = req.body.description || department.description;
      department.manager = req.body.manager || department.manager;

      const updatedDepartment = await department.save();
      res.json(updatedDepartment);
    } else {
      res.status(404).json({ message: 'Department not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete department
// @route   DELETE /api/departments/:id
// @access  Private (Admin)
const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (department) {
      await department.remove();
      res.json({ message: 'Department removed' });
    } else {
      res.status(404).json({ message: 'Department not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add employee to department
// @route   PUT /api/departments/:id/add-employee
// @access  Private (Admin, HR)
const addEmployeeToDepartment = async (req, res) => {
  const { employeeId } = req.body;

  try {
    const department = await Department.findById(req.params.id);
    const employee = await User.findById(employeeId);

    if (!department || !employee) {
      return res.status(404).json({ message: 'Department or Employee not found' });
    }

    // Add employee to department if not already added
    if (!department.employees.includes(employeeId)) {
      department.employees.push(employeeId);
      await department.save();

      // Update employee's department
      employee.department = req.params.id;
      await employee.save();
    }

    res.json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  getDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  addEmployeeToDepartment,
};