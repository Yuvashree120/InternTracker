const express = require('express');
const router = express.Router();
const { uploadResume, getMyResumes, deleteResume } = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/upload', protect, upload.single('resume'), uploadResume);
router.get('/', protect, getMyResumes);
router.delete('/:id', protect, deleteResume);

module.exports = router;
