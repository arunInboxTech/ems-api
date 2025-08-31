const db = require("../config/db");

class BatchModel {
    async findAll() {
        const [rows] = await db.execute("SELECT b.*, c.course_name  FROM tbl_batch_det b  JOIN tbl_course c ON b.batch_course_id = c.id_course");
        return rows;
    }
    

    async findByBatchId(id) {
        const [rows] = await db.execute(
            "SELECT * FROM tbl_batch_det WHERE batch_id = ?",
            [id]
        );
        return rows.length ? rows[0] : null;
    }

    async create(batchData) {
        /*
            bat_share column -> used for capturing expected_joiner
            bat_tnr_share_paid column -> used for capturing batch_expected_completion_date
            batch_status column -> used for capturing whatsapp group link       
        */
        const [result] = await db.execute(
            `INSERT INTO tbl_batch_det 
            (batch_course_id, batch_name, trainer_id, bat_share, bat_tnr_share_paid, start_date, is_batch_completed, batch_completed_date, whatsapp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                batchData.batch_course_id,
                batchData.batch_name,
                batchData.trainer_id,
                batchData.expected_joiner,
                batchData.batch_expected_completion_date,
                batchData.start_date,
                batchData.is_batch_completed,
                batchData.batch_completed_date,
                batchData.batch_status
            ]
        );
        return result.insertId;
    }

    async update(id, batchData) {
        await db.execute(
            `UPDATE tbl_batch_det SET 
            batch_branch_id=?, batch_course_id=?, batch_name=?, trainer_id=?, bat_share=?, bat_tnr_share_paid=?, 
            start_date=?, is_batch_completed=?, batch_completed_date=?,whatsapp=?
            WHERE batch_id=?`,
            [
                batchData.batch_branch_id,
                batchData.batch_course_id,
                batchData.batch_name,
                batchData.trainer_id,
                batchData.bat_share,
                batchData.bat_tnr_share_paid,
                batchData.start_date,
                batchData.is_batch_completed,
                batchData.batch_completed_date,
                batchData.batch_status,
                id
            ]
        );
    }

    async delete(id) {
        await db.execute("DELETE FROM tbl_batch_det WHERE batch_id=?", [id]);
    }
}

module.exports = new BatchModel();