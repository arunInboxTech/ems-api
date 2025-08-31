const TrainerModel = require('../models/trainerModel');

class TrainerService {
    async getAll() {
        return await TrainerModel.getAll();
    }

    async create(trainerData) {
        const id = await TrainerModel.create(trainerData);
        return {
            message: "Trainer Added Successfully",
            trainer_id: id
        };
    }

    async getTrainerById(id) {
        try {
            return await TrainerModel.getById(id);
        } catch (err) {
            throw err;
        }
    }

    async update(id, trainerData) {
        await TrainerModel.update(id, trainerData);
        return {
            message: "Trainer Updated Successfully"
        };
    }

    async delete(id) {
        await TrainerModel.delete(id);
        return {
            message: "Trainer Deleted Successfully"
        };
    }
}

module.exports = new TrainerService();