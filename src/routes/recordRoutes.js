const express = require('express');
const router = express.Router();
const { addRecord, fetchAllRecords, updateRecord, removeRecord } = require('../controllers/recordController');
const { protect } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');


router.post('/', protect, authorizeRoles('ADMIN'), addRecord);
router.get('/', protect, authorizeRoles('ADMIN', 'ANALYST', 'VIEWER'), fetchAllRecords);
router.put('/:id', protect, authorizeRoles('ADMIN'), updateRecord);
router.delete('/:id', protect, authorizeRoles('ADMIN'), removeRecord);

module.exports = router;