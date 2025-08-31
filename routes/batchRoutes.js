const express = require('express');
const router = express.Router();
const batchController = require('../controllers/batchController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Batch:
 *       type: object
 *       properties:
 *         batch_id:
 *           type: integer
 *         batch_branch_id:
 *           type: integer
 *         batch_course_id:
 *           type: integer
 *         batch_name:
 *           type: string
 *         trainer_id:
 *           type: integer
 *         bat_share:
 *           type: string
 *         bat_tnr_share_paid:
 *           type: string
 *         start_date:
 *           type: string
 *         is_batch_completed:
 *           type: string
 *           enum: ['0', '1']
 *         batch_completed_date:
 *           type: string
 *       required:
 *         - batch_branch_id
 *         - batch_course_id
 *         - batch_name
 *         - trainer_id
 */


/**
 * @swagger
 * /api/batches:
 *   get:
 *     summary: Get all batches
 *     tags: [Batch]
 *     responses:
 *       200:
 *         description: List of batches
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Batch'
 */

router.get('/', batchController.getAll.bind(batchController));


/**
 * @swagger
 * /api/batches/{id}:
 *   get:
 *     summary: Get a Batch by ID
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The Batch ID
 *     responses:
 *       200:
 *         description: Batch data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Batch'
 *       404:
 *         description: Batch not found
 */
router.get('/:id', batchController.getBatchById.bind(batchController));

/**
 * @swagger
 * /api/batches:
 *   post:
 *     summary: Add a new batch
 *     tags: [Batch]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Batch'
 *     responses:
 *       200:
 *         description: Batch Added Successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 batch_id:
 *                   type: integer
 */
router.post('/', batchController.create.bind(batchController));

/**
 * @swagger
 * /api/batches/{id}:
 *   put:
 *     summary: Update a batch
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The batch ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Batch'
 *     responses:
 *       200:
 *         description: Batch updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BatchResponse'
 *       400:
 *         description: Invalid request body
 *       404:
 *         description: Batch not found
 *       500:
 *         description: Internal server error
 */
router.put('/:id', batchController.update.bind(batchController));

/**
 * @swagger
 * /api/batches/{id}:
 *   delete:
 *     summary: Delete a batch
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Batch Deleted Successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.delete('/:id', batchController.delete.bind(batchController));

module.exports = router;