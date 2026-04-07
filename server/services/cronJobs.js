const cron = require('node-cron');
const nodemailer = require('nodemailer');
const User = require('../models/User');
const Application = require('../models/Application');
const Internship = require('../models/Internship');
const Notification = require('../models/Notification');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async (to, subject, text) => {
  try {
    await transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text });
  } catch (err) {
    console.error('Email error:', err.message);
  }
};

// Run every day at 8:00 AM
cron.schedule('0 8 * * *', async () => {
  console.log('🔔 Running daily alert job...');
  try {
    const users = await User.find();
    const now = new Date();

    for (const user of users) {
      // --- DEADLINE ALERTS ---
      const upcoming = await Internship.find({
        deadline: {
          $gte: now,
          $lte: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
        },
      });

      for (const intern of upcoming) {
        const daysLeft = Math.ceil((intern.deadline - now) / (1000 * 60 * 60 * 24));
        const msg =
          daysLeft === 0
            ? `🚨 Last date today to apply for: ${intern.title} at ${intern.company}`
            : `⏰ Deadline in ${daysLeft} day(s) for: ${intern.title} at ${intern.company}`;

        await Notification.create({ user: user._id, message: msg, type: 'deadline' });
        await sendEmail(user.email, '⏰ Internship Deadline Alert', msg);
      }

      // --- INACTIVITY ALERTS ---
      const fiveDaysAgo = new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000);
      const recentApp = await Application.findOne({
        user: user._id,
        appliedDate: { $gte: fiveDaysAgo },
      });

      if (!recentApp) {
        const msg = `👋 Hey ${user.name}, you haven't applied to any internship in 5 days. Keep going!`;
        await Notification.create({ user: user._id, message: msg, type: 'inactivity' });
        await sendEmail(user.email, '👋 Internship Tracker Reminder', msg);
      }

      // --- NEW INTERNSHIP ALERTS (based on skills) ---
      const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      const newMatches = await Internship.find({
        skillsRequired: { $in: user.skills },
        postedAt: { $gte: yesterday },
      });

      if (newMatches.length > 0) {
        const msg = `🆕 ${newMatches.length} new internship(s) match your skills! Check them out.`;
        await Notification.create({ user: user._id, message: msg, type: 'new_internship' });
        await sendEmail(user.email, '🆕 New Internships For You', msg);
      }
    }
  } catch (err) {
    console.error('Cron job error:', err.message);
  }
});

console.log('⏰ Cron jobs scheduled');
