const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Internship = require('./models/Internship');
const Application = require('./models/Application');
const Notification = require('./models/Notification');

const seedForUser = async (email) => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Find specific user
    const user = await User.findOne({ email });
    if (!user) {
      console.log(`❌ User with email ${email} not found.`);
      return;
    }

    // Find sample internships
    const internships = await Internship.find().limit(5);
    if (internships.length === 0) {
      console.log('❌ No internships found in the database. Run seed.js first.');
      return;
    }

    // --- SEED APPLICATIONS ---
    await Application.deleteMany({ user: user._id });
    const sampleApplications = [
      {
        user: user._id,
        internship: internships[0]._id, // Google Frontend
        status: 'Interview',
        appliedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        notes: 'Round 1 completed. Awaiting technical interview schedule.',
      },
      {
        user: user._id,
        internship: internships[1] ? internships[1]._id : internships[0]._id,
        status: 'Applied',
        appliedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        notes: 'Applied via portal. Submitted custom portfolio link.',
      },
      {
        user: user._id,
        internship: internships[2] ? internships[2]._id : internships[0]._id,
        status: 'Rejected',
        appliedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        notes: 'Received automated rejection email.',
      },
      {
        user: user._id,
        internship: internships[3] ? internships[3]._id : internships[0]._id,
        status: 'Selected',
        appliedDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
        notes: 'Received offer letter! Joining next month.',
      }
    ];
    await Application.insertMany(sampleApplications);
    console.log(`✅ Applications seeded for ${email}`);

    // --- SEED NOTIFICATIONS ---
    await Notification.deleteMany({ user: user._id });
    const sampleNotifications = [
      {
        user: user._id,
        message: "⏰ Deadline in 2 days for: Software Engineer Intern at Google",
        type: 'deadline',
        isRead: false
      },
      {
        user: user._id,
        message: "🆕 3 new internships match your skills!",
        type: 'new_internship',
        isRead: false
      },
      {
        user: user._id,
        message: `📈 Status updated to Selected for ${internships[3]?.title || 'Internship'}`,
        type: 'status_update',
        isRead: true
      }
    ];
    await Notification.insertMany(sampleNotifications);
    console.log(`✅ Notifications seeded for ${email}`);

  } catch (error) {
    console.error(`❌ Error seeding for ${email}:`, error);
  }
};

const run = async () => {
  await seedForUser('akilan@gmail.com');
  process.exit();
};

run();
