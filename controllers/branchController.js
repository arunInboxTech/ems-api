const branchService = require('../services/branchService');

/**
 * @typedef {import('../models/branch').Branch} Branch
 * @typedef {import('../models/branch').BranchResponse} BranchResponse
 */

class BranchController {
    /**
     * Get all branches
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async getAll(req, res) {
        try {
            const branches = await branchService.getAll();
            res.json(branches);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Add a new branch
     * @param {import('express').Request & { body: Branch }} req
     * @param {import('express').Response} res
     */
    async create(req, res) {
        try {
            const result = await branchService.create(req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Update a branch
     * @param {import('express').Request & { body: Branch, params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async update(req, res) {
        try {
            const result = await branchService.update(req.params.id, req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Delete a branch
     * @param {import('express').Request & { params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async delete(req, res) {
        try {
            const result = await branchService.delete(req.params.id);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = new BranchController();