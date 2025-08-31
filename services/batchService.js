const BatchModel = require('../models/batchModel');

class BatchService {
    async getAll() {
        return await BatchModel.findAll();
    }

    async create(batchData) {
        const id = await BatchModel.create(batchData);
        return {
            message: "Batch Added Successfully",
            batch_id: id
        };
    }

    async getBatchById(id) {
        try {
            return await BatchModel.findByBatchId(id);
        } catch (err) {
            throw err;
        }
    }


    
    async update(id, batchData) {
        await BatchModel.update(id, batchData);
        return {
            message: "Batch Updated Successfully"
        };
    }

    async delete(id) {
        await BatchModel.delete(id);
        return {
            message: "Batch Deleted Successfully"
        };
    }
}

module.exports = new BatchService();