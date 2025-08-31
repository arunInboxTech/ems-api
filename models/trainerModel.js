const db = require("../config/db");

module.exports = {
    // Get all trainers
    async getAll() {
        const [rows] = await db.execute("SELECT * FROM tbl_trainer order by trainer_id desc");
        return rows;
    },

    // Get trainer by ID
    async getById(id) {
        const [rows] = await db.execute(
            "SELECT * FROM tbl_trainer WHERE trainer_id = ?",
            [id]
        );
        return rows.length ? rows[0] : null;
    },

    // Add a new trainer
    async create(data) {
        const [result] = await db.execute(
            `INSERT INTO tbl_trainer 
                (trainer_name, trainer_phone, trainer_email, trainer_username, trainer_password, trainer_address, trainer_status)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                data.trainer_name,
                data.trainer_phone,
                data.trainer_email,
                'NA',
                'NA',
                data.trainer_address,
                data.trainer_status
            ]
        );
        return result.insertId;
    },

    // Update trainer
    async update(id, data) {
        await db.execute(
            `UPDATE tbl_trainer 
             SET trainer_name=?, trainer_phone=?, trainer_email=?, trainer_username=?, trainer_password=?, trainer_address=?, trainer_status=?
             WHERE trainer_id=?`,
            [
                data.trainer_name,
                data.trainer_phone,
                data.trainer_email,
                'NA',
                'NA',
                data.trainer_address,
                data.trainer_status,
                id
            ]
        );
    },

    // Delete trainer
    async delete(id) {
        await db.execute("DELETE FROM tbl_trainer WHERE trainer_id = ?", [id]);
    }
};