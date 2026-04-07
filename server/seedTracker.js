const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Internship = require('./models/Internship');
const Application = require('./models/Application');

const seedTracker = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Find a user (the first one)
    const user = await User.findOne();
    if (!user) {
      console.log('❌ No users found in the database. Please register a user first.');
      process.exit(1);
    }

    // Find some internships
    const internships = await Internship.find().limit(5);
    if (internships.length === 0) {
      console.log('❌ No internships found in the database. Run seed.js first.');
      process.exit(1);
    }

    // Delete existing applications for this user
    await Application.deleteMany({ user: user._id });

    const sampleApplications = [
      {
        user: user._id,
        internship: internships[0]._id, // Google Frontend
        status: 'Interview',
        appliedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
        notes: 'Round 1 completed. Awaiting technical interview schedule.',
      },
      {
        user: user._id,
        internship: internships[1] ? internships[1]._id : internships[0]._id, // Amazon Data Analyst
        status: 'Applied',
        appliedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        notes: 'Applied via portal. Submitted custom portfolio link.',
      },
      {
        user: user._id,
        internship: internships[2] ? internships[2]._id : internships[0]._id, // Microsoft Backend
        status: 'Rejected',
        appliedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        notes: 'Received automated rejection email.',
      },
      {
        user: user._id,
        internship: internships[3] ? internships[3]._id : internships[0]._id, // Flipkart ML Engineer
        status: 'Selected',
        appliedDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000), // 45 days ago
        notes: 'Received offer letter! Joining next month.',
      },
      {
        user: user._id,
        internship: internships[4] ? internships[4]._id : internships[0]._id, // Zomato UI/UX
        status: 'Applied',
        appliedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        notes: '',
      }
    ];

    await Application.insertMany(sampleApplications);
    console.log(`✅ Sample application tracker data seeded for user: ${user.email}!`);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    process.exit();
  }
};

seedTracker();
