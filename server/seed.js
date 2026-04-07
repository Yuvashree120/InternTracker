// Run this once to populate sample internship data:
// node seed.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Internship = require('./models/Internship');

const sampleInternships = [
  {
    title: 'Frontend Developer Intern',
    company: 'Google',
    location: 'Remote',
    type: 'Remote',
    skillsRequired: ['React', 'JavaScript', 'CSS'],
    description: 'Work on Google\'s internal tools using React.',
    stipend: '₹25,000/month',
    duration: '3 months',
    applyLink: 'https://careers.google.com',
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    role: 'SDE',
  },
  {
    title: 'Data Analyst Intern',
    company: 'Amazon',
    location: 'Bangalore',
    type: 'On-site',
    skillsRequired: ['Python', 'SQL', 'Excel'],
    description: 'Analyze business metrics and build dashboards.',
    stipend: '₹20,000/month',
    duration: '6 months',
    applyLink: 'https://amazon.jobs',
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    role: 'Data Analyst',
  },
  {
    title: 'Backend Developer Intern',
    company: 'Microsoft',
    location: 'Hyderabad',
    type: 'Hybrid',
    skillsRequired: ['Node.js', 'MongoDB', 'REST API'],
    description: 'Build scalable microservices for Azure platform.',
    stipend: '₹30,000/month',
    duration: '4 months',
    applyLink: 'https://careers.microsoft.com',
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    role: 'SDE',
  },
  {
    title: 'ML Engineer Intern',
    company: 'Flipkart',
    location: 'Remote',
    type: 'Remote',
    skillsRequired: ['Python', 'Machine Learning', 'TensorFlow'],
    description: 'Work on recommendation engine and search ranking.',
    stipend: '₹22,000/month',
    duration: '3 months',
    applyLink: 'https://www.flipkartcareers.com',
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    role: 'ML Engineer',
  },
  {
    title: 'UI/UX Design Intern',
    company: 'Zomato',
    location: 'Gurugram',
    type: 'On-site',
    skillsRequired: ['Figma', 'UI Design', 'Prototyping'],
    description: 'Design user experiences for Zomato mobile and web.',
    stipend: '₹15,000/month',
    duration: '2 months',
    applyLink: 'https://www.zomato.com/careers',
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    role: 'UI/UX',
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Internship.deleteMany();
  await Internship.insertMany(sampleInternships);
  console.log('✅ Sample internships seeded!');
  process.exit();
};

seed();
