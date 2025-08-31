const traineeModel = require("../models/traineeModel");

class TraineeService {
    async getAllTrainees() {
        return traineeModel.getAll();
    }
    async getAll(limit = 50, offset = 0) {
        return await traineeModel.findAll(limit, offset);
    }

    async getTraineeById(id) {
        return traineeModel.getById(id);
    }

    async createTrainee(data) {
        return traineeModel.create(data);
    }

    async updateTrainee(id, data) {
        return traineeModel.update(id, data);
    }

    async deleteTrainee(id) {
        return traineeModel.delete(id);
    }
}

module.exports = new TraineeService();