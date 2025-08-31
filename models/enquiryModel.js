const db = require("../config/db");

class EnquiryModel {
    async findAll() {
        const [rows] = await db.execute("SELECT * FROM tbl_enquiry");
        return rows;
    }

    async filterByDate(from, to) {
        const [rows] = await db.execute(
            `SELECT e.*, c.course_name, b.branch_name
             FROM tbl_enquiry AS e
             LEFT JOIN tbl_course AS c ON e.enq_course_id = c.id_course
             LEFT JOIN tbl_branch AS b ON b.id_branch = e.enq_branch_id
             WHERE e.enq_next_flw_dt1 BETWEEN ? AND ?`,
            [from, to]
        );
        return rows;
    }

    async search(params) {
        let conditions = [];
        let values = [];
        const {
            from, to, status, mobile, source, course_id, branch_id, assigned_to
        } = params;

        if (from && to) {
            conditions.push("e.enq_next_flw_dt1 BETWEEN ? AND ?");
            values.push(from, to);
        }
        if (status) {
            conditions.push("e.enq_status = ?");
            values.push(status);
        }
        if (mobile) {
            conditions.push("e.enq_phone1 LIKE ?");
            values.push(`%${mobile}%`);
        }
        if (source) {
            conditions.push("e.enq_source = ?");
            values.push(source);
        }
        if (course_id) {
            conditions.push("e.enq_course_id = ?");
            values.push(course_id);
        }
        if (branch_id) {
            conditions.push("e.enq_branch_id = ?");
            values.push(branch_id);
        }
        if (assigned_to) {
            conditions.push("e.enq_by = ?");
            values.push(assigned_to);
        }

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
        const query = `
            SELECT 
                e.*, c.course_name, b.branch_name, u.user_name 
            FROM 
                tbl_enquiry AS e
            LEFT JOIN 
                tbl_course AS c ON e.enq_course_id = c.id_course
            LEFT JOIN 
                tbl_branch AS b ON e.enq_branch_id = b.id_branch
            LEFT JOIN 
                tbl_users AS u ON e.enq_by = u.id_user
            ${whereClause}
            ORDER BY e.enq_id DESC
            LIMIT 100;
        `;
        const [rows] = await db.execute(query, values);
        return rows;
    }

    async create(enquiryData) {
        const insertEnquirySql = `
            INSERT INTO tbl_enquiry (
                enq_branch_id, enq_batch_id, enq_name, enq_phone1, enq_phone2, enq_landline, enq_email, enq_experience,
                enq_current_company, enq_passedout, enq_source, enq_present_location, enq_course_id, enq_trainer,
                enq_course_type, enq_visited, enq_status, enq_expected_joiner, enq_final_status, enq_called_option,
                enq_called_reason, enq_reach, enq_comments, enq_fee_cmts, enq_by, enq_date, enq_next_flw_dt,
                enq_date1, enq_next_flw_dt1, enq_sent_det, joined_date
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 
                IFNULL(STR_TO_DATE(?, '%Y-%m-%d'), NULL)
            )
        `;
        const insertEnquiryParams = [
            enquiryData.enq_branch_id,
            enquiryData.enq_batch_id,
            enquiryData.enq_name,
            enquiryData.enq_phone1,
            enquiryData.enq_phone2,
            enquiryData.enq_landline,
            enquiryData.enq_email,
            enquiryData.enq_experience,
            enquiryData.enq_current_company,
            enquiryData.enq_passedout,
            enquiryData.enq_source,
            enquiryData.enq_present_location,
            enquiryData.enq_course_id,
            enquiryData.enq_trainer,
            enquiryData.enq_course_type,
            enquiryData.enq_visited,
            enquiryData.enq_status,
            enquiryData.enq_expected_joiner,
            enquiryData.enq_final_status,
            enquiryData.enq_called_option,
            enquiryData.enq_called_reason,
            enquiryData.enq_reach,
            enquiryData.enq_comments,
            enquiryData.enq_fee_cmts,
            enquiryData.enq_by,
            enquiryData.enq_date,
            enquiryData.enq_next_flw_dt,
            enquiryData.enq_date1,
            enquiryData.enq_next_flw_dt1,
            enquiryData.enq_sent_det,
            enquiryData.joined_date
        ];
        const [result] = await db.execute(insertEnquirySql, insertEnquiryParams);
        return result.insertId;
    }

    async logVisit(last_id) {
        await db.execute(
            `INSERT INTO tbl_visited (venq_id, visited, visited_on) VALUES (?, 1, CURDATE())`,
            [last_id]
        );
    }

    async logEnquiry(last_id, log_status, enq_comments, enq_by, enq_date, enq_next_flw_dt) {
        await db.execute(
            `INSERT INTO tbl_enquiry_log (enq_id, enq_status, enq_comments, enq_by, enq_date, enq_next_flw_dt, enq_logged_on)
             VALUES (?, ?, ?, ?, ?, ?, CURDATE())`,
            [last_id, log_status, enq_comments, enq_by, enq_date, enq_next_flw_dt]
        );
    }

    async update(id, enquiryData) {
        const updateSql = `
            UPDATE tbl_enquiry SET
                enq_branch_id=?, enq_batch_id=?, enq_name=?, enq_phone1=?, enq_phone2=?, enq_landline=?, enq_email=?, enq_experience=?,
                enq_current_company=?, enq_passedout=?, enq_source=?, enq_present_location=?, enq_course_id=?, enq_trainer=?,
                enq_course_type=?, enq_visited=?, enq_status=?, enq_expected_joiner=?, enq_final_status=?, enq_called_option=?,
                enq_called_reason=?, enq_reach=?, enq_comments=?, enq_fee_cmts=?, enq_by=?, enq_date=?, enq_next_flw_dt=?,
                enq_date1=?, enq_next_flw_dt1=?, enq_sent_det=?, joined_date=?
            WHERE enq_id=?
        `;
        const params = [
            enquiryData.enq_branch_id,
            enquiryData.enq_batch_id,
            enquiryData.enq_name,
            enquiryData.enq_phone1,
            enquiryData.enq_phone2,
            enquiryData.enq_landline,
            enquiryData.enq_email,
            enquiryData.enq_experience,
            enquiryData.enq_current_company,
            enquiryData.enq_passedout,
            enquiryData.enq_source,
            enquiryData.enq_present_location,
            enquiryData.enq_course_id,
            enquiryData.enq_trainer,
            enquiryData.enq_course_type,
            enquiryData.enq_visited,
            enquiryData.enq_status,
            enquiryData.enq_expected_joiner,
            enquiryData.enq_final_status,
            enquiryData.enq_called_option,
            enquiryData.enq_called_reason,
            enquiryData.enq_reach,
            enquiryData.enq_comments,
            enquiryData.enq_fee_cmts,
            enquiryData.enq_by,
            enquiryData.enq_date,
            enquiryData.enq_next_flw_dt,
            enquiryData.enq_date1,
            enquiryData.enq_next_flw_dt1,
            enquiryData.enq_sent_det,
            enquiryData.joined_date,
            id
        ];
        await db.execute(updateSql, params);
    }

    async delete(id) {
        await db.execute("DELETE FROM tbl_enquiry WHERE enq_id=?", [id]);
    }
}

module.exports = new EnquiryModel();