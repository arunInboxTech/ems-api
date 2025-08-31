const BranchModel = require('../models/branchModel');

class BranchService {
    async getAll() {
        return await BranchModel.findAll();
    }

    async create(branchData) {
        const id = await BranchModel.create(branchData);
        return {
            message: "Branch Added Successfully",
            id_branch: id
        };
    }

    async update(id, branchData) {
        await BranchModel.update(id, branchData);
        return {
            message: "Branch Updated Successfully"
        };
    }

    async delete(id) {
        await BranchModel.delete(id);
        return {
            message: "Branch Deleted Successfully"
        };
    }
}

module.exports = new BranchService();