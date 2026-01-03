import mongoose from 'mongoose';

// Define the Attendance schema
const attendanceSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User model
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  checkIn: {
    type: Date,
  },
  checkOut: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['Present', 'Absent', 'Late'], // Possible statuses
    default: 'Absent',
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
});

export default mongoose.model('Attendance', attendanceSchema);