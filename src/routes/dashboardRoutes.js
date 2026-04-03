const express = require('express');
const router = express.Router();
const { getSummary } = require('../controllers/dashboardController');
const { protect } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');


router.get('/summary', protect, authorizeRoles('ADMIN', 'ANALYST'), getSummary);

module.exports = router;