const trainerService = require('../services/trainerService');

/**
 * @typedef {import('../models/trainer').Trainer} Trainer
 * @typedef {import('../models/trainer').TrainerResponse} TrainerResponse
 */
class TrainerController {
    /**
     * Get all trainers
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async getAll(req, res) {
        try {
            const trainers = await trainerService.getAll();
            res.json(trainers);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Get trainer by ID
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async getTrainerById(req, res) {
        try {
            const { id } = req.params;
            const trainer = await trainerService.getTrainerById(id);
            if (!trainer) {
                return res.status(404).json({ message: "Trainer not found" });
            }
            res.json(trainer);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Add a new trainer
     * @param {import('express').Request & { body: Trainer }} req
     * @param {import('express').Response} res
     */
    async create(req, res) {
        try {
            const result = await trainerService.create(req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Update a trainer
     * @param {import('express').Request & { body: Trainer, params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async update(req, res) {
        try {
            const result = await trainerService.update(req.params.id, req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Delete a trainer
     * @param {import('express').Request & { params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async delete(req, res) {
        try {
            const result = await trainerService.delete(req.params.id);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = new TrainerController();