const express = require('express');
const router = express.Router();
const leadScoreController = require('../controllers/leadScoreController');
const leadScoreModel = require("../models/leadScoreModel");

// Initialize model at startup
(async () => {
  await leadScoreModel.initModel();
  console.log("Lead score model loaded");
})();


/**
 * @swagger
 * components:
 *   schemas:
 *     LeadScoreRequest:
 *       type: object
 *       properties:
 *         enq_source:
 *           type: string
 *         enq_course_id:
 *           type: integer
 *         enq_status:
 *           type: string
 *         enq_expected_joiner:
 *           type: integer
 *         enq_experience:
 *           type: number
 *         enq_comments:
 *           type: string
 *       required:
 *         - enq_source
 *         - enq_course_id
 *         - enq_status
 *         - enq_expected_joiner
 *
 *     LeadScoreResponse:
 *       type: object
 *       properties:
 *         join_probability:
 *           type: number
 *           description: Probability of the lead joining
 */

/**
 * @swagger
 * /api/leadScore:
 *   post:
 *     summary: Predict the probability of a lead joining
 *     tags: [LeadScore]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LeadScoreRequest'
 *     responses:
 *       200:
 *         description: Predicted lead score
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LeadScoreResponse'
 *       500:
 *         description: Server error
 */
router.post("/", leadScoreController.predict.bind(leadScoreController));



module.exports = router;