const traineeService = require("../services/traineeService");

/**
 * @typedef {import('../models/trainee').} Trainee
 * @typedef {import('../models/trainee').TraineeResponse} TraineeResponse
 */
class TraineeController {
    // async getAll(req, res) {
    //     try {
    //         const trainees = await traineeService.getAllTrainees();
    //         res.json(trainees);
    //     } catch (err) {
    //         res.status(500).json({ error: err.message });
    //     }
    // }

    async getAll(req, res, next) {
        try {
            const limit = parseInt(req.query.limit) || 50; // default 50
            const offset = parseInt(req.query.offset) || 0; // default start
            const trainees = await traineeService.getAll(limit, offset);

            res.json({
                total: trainees.length, //  return total count from DB if needed
                limit,
                offset,
                data: trainees
            });
        } catch (err) {
            next(err);
        }
    }
    async getById(req, res) {
        try {
            const { id } = req.params;
            const trainee = await traineeService.getTraineeById(id);
            if (!trainee) return res.status(404).json({ message: "Trainee not found" });
            res.json(trainee);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async create(req, res) {
        try {
            const insertId = await traineeService.createTrainee(req.body);
            res.json({ message: "Trainee Added Successfully", trnee_id: insertId });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;
            await traineeService.updateTrainee(id, req.body);
            res.json({ message: "Trainee Updated Successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;
            await traineeService.deleteTrainee(id);
            res.json({ message: "Trainee Deleted Successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = new TraineeController();