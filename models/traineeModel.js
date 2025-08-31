const db = require("../config/db");

class TraineeModel {
    async getAll() {
        const [rows] = await db.execute("SELECT * FROM tbl_trainee");
        return rows;
    }

    async findAll(limit, offset) {
        const query = `
        SELECT * FROM tbl_trainee
        LIMIT ? OFFSET ?
    `;
        return await db.query(query, [limit, offset]);
    }

    async getById(id) {
        const [rows] = await db.execute("SELECT * FROM tbl_trainee WHERE trnee_id=?", [id]);
        return rows[0];
    }

    async create(data) {
        const [result] = await db.execute(
            `INSERT INTO tbl_trainee (
                trnee_id_branch, trnee_id_batch, trnee_id_trainer, trnee_enq_id, trnee_name, trnee_phone1, trnee_phone2, trnee_landline, trnee_email,
                trnee_course_id, trnee_course_fee, trnee_discount_offer, trnee_dis_off_desc, trnee_fee_final, trnee_fee_paid,
                trnee_trainer_share_percent, trnee_trainer_share_amt, trnee_spl_req, trnee_referral, trnee_candidate_id,
                trnee_photo, trnee_occupation, trnee_organization, trnee_joining_date, trnee_joining_date1, trnee_end_date
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                data.trnee_id_branch,
                data.trnee_id_batch,
                data.trnee_id_trainer,
                data.trnee_enq_id,
                data.trnee_name,
                data.trnee_phone1,
                data.trnee_phone2,
                data.trnee_landline,
                data.trnee_email,
                data.trnee_course_id,
                data.trnee_course_fee,
                data.trnee_discount_offer,
                data.trnee_dis_off_desc,
                data.trnee_fee_final,
                data.trnee_fee_paid,
                data.trnee_trainer_share_percent,
                data.trnee_trainer_share_amt,
                data.trnee_spl_req,
                data.trnee_referral,
                data.trnee_candidate_id,
                data.trnee_photo,
                data.trnee_occupation,
                data.trnee_organization,
                data.trnee_joining_date,
                data.trnee_joining_date1,
                data.trnee_end_date
            ]
        );
        return result.insertId;
    }

    async update(id, data) {
        await db.execute(
            `UPDATE tbl_trainee SET
                trnee_id_branch=?, trnee_id_batch=?, trnee_id_trainer=?, trnee_enq_id=?, trnee_name=?, trnee_phone1=?, trnee_phone2=?, trnee_landline=?, trnee_email=?,
                trnee_course_id=?, trnee_course_fee=?, trnee_discount_offer=?, trnee_dis_off_desc=?, trnee_fee_final=?, trnee_fee_paid=?,
                trnee_trainer_share_percent=?, trnee_trainer_share_amt=?, trnee_spl_req=?, trnee_referral=?, trnee_candidate_id=?,
                trnee_photo=?, trnee_occupation=?, trnee_organization=?, trnee_joining_date=?, trnee_joining_date1=?, trnee_end_date=?
            WHERE trnee_id=?`,
            [
                data.trnee_id_branch,
                data.trnee_id_batch,
                data.trnee_id_trainer,
                data.trnee_enq_id,
                data.trnee_name,
                data.trnee_phone1,
                data.trnee_phone2,
                data.trnee_landline,
                data.trnee_email,
                data.trnee_course_id,
                data.trnee_course_fee,
                data.trnee_discount_offer,
                data.trnee_dis_off_desc,
                data.trnee_fee_final,
                data.trnee_fee_paid,
                data.trnee_trainer_share_percent,
                data.trnee_trainer_share_amt,
                data.trnee_spl_req,
                data.trnee_referral,
                data.trnee_candidate_id,
                data.trnee_photo,
                data.trnee_occupation,
                data.trnee_organization,
                data.trnee_joining_date,
                data.trnee_joining_date1,
                data.trnee_end_date,
                id
            ]
        );
    }

    async delete(id) {
        await db.execute("DELETE FROM tbl_trainee WHERE trnee_id=?", [id]);
    }
}

module.exports = new TraineeModel();