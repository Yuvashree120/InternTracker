const express = require('express');
const router = express.Router();
const { getNotifications, markRead, markAllRead, getNotificationById } = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getNotifications);
router.get('/:id', protect, getNotificationById);
router.put('/read-all', protect, markAllRead);
router.put('/:id/read', protect, markRead);

module.exports = router;
