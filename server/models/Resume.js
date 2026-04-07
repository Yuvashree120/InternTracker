const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filename: { type: String, required: true },
  fileUrl: { type: String, required: true },
  tag: { type: String, default: 'General' },
  keywords: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
