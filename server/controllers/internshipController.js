const Internship = require('../models/Internship');
const User = require('../models/User');

// GET /api/internships
const getInternships = async (req, res) => {
  try {
    const { role, location, skills, search } = req.query;
    let filter = {};

    if (role) filter.role = { $regex: role, $options: 'i' };
    if (location) filter.type = location;
    if (skills) {
      const skillArray = skills.split(',');
      filter.skillsRequired = { $in: skillArray };
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    const internships = await Internship.find(filter).sort({ postedAt: -1 });
    res.json(internships);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/internships/:id
const getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) return res.status(404).json({ message: 'Internship not found' });
    res.json(internship);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/internships (admin use - seed data)
const createInternship = async (req, res) => {
  try {
    const internship = await Internship.create(req.body);
    res.status(201).json(internship);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/internships/bookmark/:id
const bookmarkInternship = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const internshipId = req.params.id;
    const isBookmarked = user.bookmarks.includes(internshipId);

    if (isBookmarked) {
      user.bookmarks = user.bookmarks.filter(id => id.toString() !== internshipId);
    } else {
      user.bookmarks.push(internshipId);
    }

    await user.save();
    res.json({ bookmarks: user.bookmarks, isBookmarked: !isBookmarked });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/internships/bookmarks
const getBookmarks = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('bookmarks');
    res.json(user.bookmarks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/internships/recommendations
const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const recommended = await Internship.find({
      skillsRequired: { $in: user.skills },
    }).limit(10);
    res.json(recommended);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getInternships, getInternshipById, createInternship, bookmarkInternship, getBookmarks, getRecommendations };
