const express = require('express');
const router = express.Router();
const trainerController = require('../controllers/trainerController');

/**
 * @swagger
 * tags:
 *   name: Trainer
 *   description: Trainer management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Trainer:
 *       type: object
 *       properties:
 *         trainer_id:
 *           type: integer
 *           description: Auto-generated ID of the trainer
 *           example: 11 *        
 *         trainer_name:
 *           type: string
 *           description: Full name of the trainer
 *           example: John Doe
 *         trainer_phone:
 *           type: string
 *           description: Contact phone number of the trainer
 *           example: "9876543210"
 *         trainer_email:
 *           type: string
 *           description: Email address of the trainer
 *           example: john.doe@example.com *        
 *         trainer_address:
 *           type: string
 *           description: Full address of the trainer
 *           example: "123 Main Street, City, Country"
 *         trainer_status:
 *           type: string
 *           description: Status of the trainer (1 = active, 0 = inactive)
 *           example: "1"
 *     TrainerResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Trainer created successfully
 *         trainer_id:
 *           type: integer
 *           example: 11
 */

/**
 * @swagger
 * /api/trainers:
 *   get:
 *     summary: Get all trainers
 *     tags: [Trainer]
 *     responses:
 *       200:
 *         description: List of trainers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Trainer'
 */
router.get('/', trainerController.getAll.bind(trainerController));

/**
 * @swagger
 * /api/trainers/{id}:
 *   get:
 *     summary: Get a trainer by ID
 *     tags: [Trainer]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Trainer ID
 *     responses:
 *       200:
 *         description: Trainer details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Trainer'
 *       404:
 *         description: Trainer not found
 *       500:
 *         description: Server error
 */
router.get('/:id', trainerController.getTrainerById.bind(trainerController));

/**
 * @swagger
 * /api/trainers:
 *   post:
 *     summary: Add a new trainer
 *     tags: [Trainer]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Trainer'
 *     responses:
 *       201:
 *         description: Trainer added successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TrainerResponse'
 */
router.post('/', trainerController.create.bind(trainerController));

/**
 * @swagger
 * /api/trainers/{id}:
 *   put:
 *     summary: Update a trainer
 *     tags: [Trainer]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Trainer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Trainer'
 *     responses:
 *       200:
 *         description: Trainer updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TrainerResponse'
 */
router.put('/:id', trainerController.update.bind(trainerController));

/**
 * @swagger
 * /api/trainers/{id}:
 *   delete:
 *     summary: Delete a trainer
 *     tags: [Trainer]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Trainer ID
 *     responses:
 *       200:
 *         description: Trainer deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Trainer deleted successfully
 */
router.delete('/:id', trainerController.delete.bind(trainerController));

module.exports = router;