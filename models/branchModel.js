const db = require("../config/db");

class BranchModel {
    async findAll() {
        const [rows] = await db.execute("SELECT * FROM tbl_branch");
        return rows;
    }

    async create(branchData) {
        const [result] = await db.execute(
            `INSERT INTO tbl_branch (branch_name, branch_address, branch_phone1, branch_phone2) 
             VALUES (?, ?, ?, ?)`,
            [
                branchData.branch_name,
                branchData.branch_address,
                branchData.branch_phone1,
                branchData.branch_phone2
            ]
        );
        return result.insertId;
    }

    async update(id, branchData) {
        await db.execute(
            `UPDATE tbl_branch 
             SET branch_name=?, branch_address=?, branch_phone1=?, branch_phone2=? 
             WHERE id_branch=?`,
            [
                branchData.branch_name,
                branchData.branch_address,
                branchData.branch_phone1,
                branchData.branch_phone2,
                id
            ]
        );
    }

    async delete(id) {
        await db.execute("DELETE FROM tbl_branch WHERE id_branch=?", [id]);
    }
}

module.exports = new BranchModel();