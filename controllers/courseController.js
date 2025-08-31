const courseService = require('../services/courseService');


/**
 * @typedef {import('../models/course').Course} Course
 * @typedef {import('../models/course').CourseResponse} CourseResponse
 */

class CourseController {
    /**
     * Get all courses
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async getAll(req, res) {
        try {
            const courses = await courseService.getAll();
            res.json(courses);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Get all course by Id
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async getById(req, res) {
        try {
            const { id } = req.params;
            const course = await courseService.getById(id);
            if (!course) {
                return res.status(404).json({ message: "Course not found" });
            }
            res.json(course);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }



    /**
     * Add a new course
     * @param {import('express').Request & { body: Course }} req
     * @param {import('express').Response} res
     */
    async create(req, res) {
        try {
            const result = await courseService.create(req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Update a course
     * @param {import('express').Request & { body: Course, params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async update(req, res) {
        try {
            const result = await courseService.update(req.params.id, req.body);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    /**
     * Delete a course
     * @param {import('express').Request & { params: { id: string } }} req
     * @param {import('express').Response} res
     */
    async delete(req, res) {
        try {
            const result = await courseService.delete(req.params.id);
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = new CourseController();