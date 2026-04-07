const Application = require('../models/Application');
const User = require('../models/User');
const Notification = require('../models/Notification');

// POST /api/applications
const addApplication = async (req, res) => {
  try {
    const { internshipId, resumeId, notes } = req.body;

    const application = await Application.create({
      user: req.user._id,
      internship: internshipId,
      resume: resumeId,
      notes,
    });

    const populatedApp = await Application.findById(application._id).populate('internship');

    // Create notification
    await Notification.create({
      user: req.user._id,
      message: `✅ Applied to ${populatedApp.internship.title} at ${populatedApp.internship.company}`,
      type: 'status_update'
    });

    // Update streak
    const user = await User.findById(req.user._id);
    const today = new Date().setHours(0, 0, 0, 0);
    const lastDate = user.lastApplicationDate
      ? new Date(user.lastApplicationDate).setHours(0, 0, 0, 0)
      : null;

    if (lastDate === today) {
      // Same day, no streak change
    } else if (lastDate === today - 86400000) {
      user.applicationStreak += 1;
    } else {
      user.applicationStreak = 1;
    }

    user.lastApplicationDate = new Date();
    await user.save();

    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/applications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id })
      .populate('internship')
      .populate('resume')
      .sort({ appliedDate: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/applications/:id/status
const updateStatus = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id).populate('internship');
    if (!app) return res.status(404).json({ message: 'Application not found' });
    app.status = req.body.status;
    await app.save();

    // Create notification
    await Notification.create({
      user: req.user._id,
      message: `📈 Status updated to ${app.status} for ${app.internship.title}`,
      type: 'status_update'
    });
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/applications/:id
const deleteApplication = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    await app.deleteOne();
    res.json({ message: 'Application removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/applications/analytics
const getAnalytics = async (req, res) => {
  try {
    const apps = await Application.find({ user: req.user._id });
    const total = apps.length;
    const selected = apps.filter(a => a.status === 'Selected').length;
    const interviews = apps.filter(a => a.status === 'Interview').length;
    const rejected = apps.filter(a => a.status === 'Rejected').length;

    const user = await User.findById(req.user._id);

    res.json({
      total,
      selected,
      interviews,
      rejected,
      successRate: total ? ((selected / total) * 100).toFixed(1) : 0,
      interviewRate: total ? ((interviews / total) * 100).toFixed(1) : 0,
      streak: user.applicationStreak,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addApplication, getMyApplications, updateStatus, deleteApplication, getAnalytics };
