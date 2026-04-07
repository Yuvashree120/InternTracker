const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, default: 'Remote' },
  type: { type: String, enum: ['Remote', 'On-site', 'Hybrid'], default: 'Remote' },
  skillsRequired: [{ type: String }],
  description: { type: String },
  stipend: { type: String },
  duration: { type: String },
  applyLink: { type: String },
  deadline: { type: Date },
  role: { type: String },
  postedAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Internship', internshipSchema);
