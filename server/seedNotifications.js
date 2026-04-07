const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Notification = require('./models/Notification');

const seedNotifications = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const user = await User.findOne();
        if (!user) {
            console.log('❌ No users found. Please register first.');
            process.exit(1);
        }

        // Clear existing notifications for this user
        await Notification.deleteMany({ user: user._id });

        const dummyNotifications = [
            {
                user: user._id,
                message: "⏰ Deadline in 2 days for: Software Engineer Intern at Google",
                type: 'deadline',
                isRead: false
            },
            {
                user: user._id,
                message: "🆕 3 new internships match your 'React' and 'Node.js' skills!",
                type: 'new_internship',
                isRead: false
            },
            {
                user: user._id,
                message: "📈 Status updated to Interview for your application at Amazon",
                type: 'status_update',
                isRead: false
            },
            {
                user: user._id,
                message: "👋 Hey, you haven't applied to any internships in 5 days. Keep up the hunt!",
                type: 'inactivity',
                isRead: true
            },
            {
                user: user._id,
                message: "✅ Successfully applied to Backend Developer at Microsoft",
                type: 'status_update',
                isRead: true
            }
        ];

        await Notification.insertMany(dummyNotifications);
        console.log(`✅ Dummy notifications seeded for user: ${user.email}`);

    } catch (err) {
        console.error('❌ Error seeding notifications:', err.message);
    } finally {
        process.exit();
    }
};

seedNotifications();
