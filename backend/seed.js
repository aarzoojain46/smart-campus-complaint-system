// Inserts demo data for LOCAL DEVELOPMENT. Safe to run more than once.
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Complaint = require('./models/Complaint');
const Comment = require('./models/Comment');

const users = [
  { key: 'admin', name: 'Campus Admin', email: 'admin@campus.test', password: 'Admin@123', role: 'ADMIN' },
  { key: 'asha', name: 'Asha Verma', email: 'asha@campus.test', password: 'Student@123', role: 'STUDENT', studentId: 'STU001', department: 'Computer Science', hostel: 'Block A' },
  { key: 'rohan', name: 'Rohan Mehta', email: 'rohan@campus.test', password: 'Student@123', role: 'STUDENT', studentId: 'STU002', department: 'Mechanical', hostel: 'Block C' },
  { key: 'ravi', name: 'Ravi Kumar', email: 'ravi@campus.test', password: 'Staff@123', role: 'STAFF', department: 'Electrical and IT' },
  { key: 'meena', name: 'Meena Joshi', email: 'meena@campus.test', password: 'Staff@123', role: 'STAFF', department: 'Civil and Sanitation' },
];

// [title, description, category, priority, status, student, staff, notes]
const complaints = [
  ['Ceiling fan not working', 'The fan in room A-204 has stopped working since Monday.', 'Hostel', 'Medium', 'Pending', 'asha', null],
  ['Projector shows no display', 'The projector in lecture hall 3 does not detect any laptop.', 'Classroom', 'High', 'In Progress', 'rohan', 'ravi'],
  ['Sparking switchboard', 'The switchboard near the library entrance sparks when used.', 'Electricity', 'High', 'In Progress', 'asha', 'ravi'],
  ['Wi-Fi drops every evening', 'Internet in Block C disconnects repeatedly after 7 PM.', 'Wi-Fi / Internet', 'Medium', 'Pending', 'rohan', null],
  ['No water on second floor', 'There has been no water supply on the second floor of Block A.', 'Water Supply', 'High', 'Resolved', 'asha', 'meena', 'Replaced the faulty valve and restored the supply.'],
  ['Washroom needs cleaning', 'The ground floor washroom in the academic block is very dirty.', 'Sanitation', 'Low', 'Resolved', 'rohan', 'meena', 'Cleaned and added to the daily schedule.'],
  ['Broken chair in classroom', 'Two chairs in room CR-12 have broken back rests.', 'Furniture', 'Low', 'Pending', 'asha', 'meena'],
  ['Request for pet entry', 'Please allow students to keep pets in hostel rooms.', 'Other', 'Low', 'Rejected', 'rohan', null, 'Hostel rules do not allow pets.'],
];

async function seed() {
  if (process.env.NODE_ENV === 'production') throw new Error('Do not seed demo accounts in production');
  await connectDB();

  const ids = {};
  let newUsers = 0;
  for (const { key, ...data } of users) {
    let user = await User.findOne({ email: data.email });
    if (!user) {
      user = await User.create(data);
      newUsers += 1;
    }
    ids[key] = user._id;
  }

  let newComplaints = 0;
  for (const [index, row] of complaints.entries()) {
    const [title, description, category, priority, status, student, staff, notes = ''] = row;
    const complaintId = `CMP-DEMO-${String(index + 1).padStart(4, '0')}`;
    if (await Complaint.exists({ complaintId })) continue;

    const complaint = await Complaint.create({
      complaintId, title, description, category, priority, status,
      submittedBy: ids[student],
      assignedTo: staff ? ids[staff] : null,
      resolutionNotes: notes,
      resolvedAt: status === 'Resolved' ? new Date() : null,
    });
    if (status === 'In Progress') {
      await Comment.create({ complaint: complaint._id, user: ids[staff], message: 'I have inspected the issue and started work.' });
    }
    newComplaints += 1;
  }

  console.log(`Seed complete: ${newUsers} users and ${newComplaints} complaints added.`);
}

seed()
  .catch((error) => {
    console.error(`Seed failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
