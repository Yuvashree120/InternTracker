const express = require('express');
const router = express.Router();
const {
  addApplication,
  getMyApplications,
  updateStatus,
  deleteApplication,
  getAnalytics,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addApplication);
router.get('/', protect, getMyApplications);
router.get('/analytics', protect, getAnalytics);
router.put('/:id/status', protect, updateStatus);
router.delete('/:id', protect, deleteApplication);

module.exports = router;
