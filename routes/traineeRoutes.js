const express = require("express");
const router = express.Router();
const traineeController = require("../controllers/traineeController");

/**
 * @swagger
 * tags:
 *   name: Trainee
 *   description: Trainee management APIs
 *
 * components:
 *   schemas:
 *     Trainee:
 *       type: object
 *       properties:
 *         trnee_id:
 *           type: integer
 *         trnee_id_branch:
 *           type: integer
 *         trnee_id_batch:
 *           type: integer
 *         trnee_id_trainer:
 *           type: integer
 *         trnee_enq_id:
 *           type: integer
 *         trnee_name:
 *           type: string
 *         trnee_phone1:
 *           type: string
 *         trnee_phone2:
 *           type: string
 *         trnee_landline:
 *           type: string
 *         trnee_email:
 *           type: string
 *         trnee_course_id:
 *           type: integer
 *         trnee_course_fee:
 *           type: number
 *         trnee_discount_offer:
 *           type: number
 *         trnee_dis_off_desc:
 *           type: string
 *         trnee_fee_final:
 *           type: number
 *         trnee_fee_paid:
 *           type: number
 *         trnee_trainer_share_percent:
 *           type: number
 *         trnee_trainer_share_amt:
 *           type: number
 *         trnee_spl_req:
 *           type: string
 *         trnee_referral:
 *           type: string
 *         trnee_candidate_id:
 *           type: string
 *         trnee_photo:
 *           type: string
 *         trnee_occupation:
 *           type: string
 *         trnee_organization:
 *           type: string
 *         trnee_joining_date:
 *           type: string
 *           format: date
 *         trnee_joining_date1:
 *           type: string
 *           format: date
 *         trnee_end_date:
 *           type: string
 *           format: date
 *       example:
 *         trnee_id: 1
 *         trnee_id_branch: 1
 *         trnee_id_batch: 2
 *         trnee_id_trainer: 3
 *         trnee_name: John Doe
 *         trnee_email: john@example.com
 */

/**
 * @swagger
 * /api/trainees:
 *   get:
 *     summary: Get all trainees
 *     tags: [Trainee]
 *     responses:
 *       200:
 *         description: List of trainees
 */
router.get("/", traineeController.getAll.bind(traineeController));

/**
 * @swagger
 * /api/trainees:
 *   get:
 *     summary: Get all trainees
 *     tags: [Trainee]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Limit the number of trainees returned
 *     responses:
 *       200:
 *         description: List of trainees
 *       500:
 *         description: Internal server error
 */
router.get("/", traineeController.getAll.bind(traineeController));

/**
 * @swagger
 * /api/trainees:
 *   post:
 *     summary: Add a new trainee
 *     tags: [Trainee]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Trainee'
 *     responses:
 *       200:
 *         description: Trainee added successfully
 */
router.post("/", traineeController.create.bind(traineeController));

/**
 * @swagger
 * /api/trainees/{id}:
 *   put:
 *     summary: Update a trainee
 *     tags: [Trainee]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Trainee'
 *     responses:
 *       200:
 *         description: Trainee updated successfully
 */
router.put("/:id", traineeController.update.bind(traineeController));

/**
 * @swagger
 * /api/trainees/{id}:
 *   delete:
 *     summary: Delete a trainee
 *     tags: [Trainee]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Trainee deleted successfully
 */
router.delete("/:id", traineeController.delete.bind(traineeController));

module.exports = router;