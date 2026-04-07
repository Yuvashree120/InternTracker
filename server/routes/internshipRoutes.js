const express = require('express');
const router = express.Router();
const {
  getInternships,
  getInternshipById,
  createInternship,
  bookmarkInternship,
  getBookmarks,
  getRecommendations,
} = require('../controllers/internshipController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getInternships);
router.post('/', protect, createInternship);
router.get('/bookmarks', protect, getBookmarks);
router.get('/recommendations', protect, getRecommendations);
router.get('/:id', protect, getInternshipById);
router.post('/bookmark/:id', protect, bookmarkInternship);

module.exports = router;
