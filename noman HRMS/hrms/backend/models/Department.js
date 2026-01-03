import mongoose from 'mongoose';

// Define the Department schema
const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Department name is mandatory
    unique: true, // Department names must be unique
  },
  description: {
    type: String,
  },
  manager: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User model (manager of the department)
  },
  employees: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Array of references to User model (employees in the department)
  }],
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
});

export default mongoose.model('Department', departmentSchema);