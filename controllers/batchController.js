const batchService = require('../services/batchService');
/**
 * @typedef {import('../models/batch').Batch} Batch
 * @typedef {import('../models/batch').BatchResponse} BatchResponse
 */
class BatchController {
    /**
     * Get all batches
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async getAll(req, res) {
        try {
            const batches = await batchService.getAll();
            res.json(batches);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
    * Get batche by ID
    * @param {import('express').Request} req
    * @param {import('express').Response} res
    */
    async getBatchById(req, res) {
        debugger;
        try {
            const { id } = req.params;
            const course = await batchService.getBatchById(id);
            if (!course) {
                return res.status(404).json({ message: "Batch not found" });
            }
            res.json(course);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Add a new batch
     * @param {import('express').Request & { body: Batch }} req
     * @param {import('express').Response} res
     */
    async create(req, res) {
        try {
            const result = await batchService.create(req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
    /**
     * Update a batch
     * @param {import('express').Request & { body: Batch, params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async update(req, res) {
        try {
            const result = await batchService.update(req.params.id, req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
    /**
     * Delete a batch
     * @param {import('express').Request & { params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async delete(req, res) {
        try {
            const result = await batchService.delete(req.params.id);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}
module.exports = new BatchController();