const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

/**
 * @swagger
 * /reports/summary:
 *   get:
 *     summary: Get summary report
 *     tags: [Report]
 *     responses:
 *       200:
 *         description: Summary report data
 */
//router.get('/summary', reportController.getSummaryReport);

// Add more report endpoints as needed
module.exports = router;