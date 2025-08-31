const db = require("../config/db");

class CourseModel {
    async findAll() {
        const [rows] = await db.execute("SELECT * FROM tbl_course");
        return rows;
    }

    async findById(id) {
        const [rows] = await db.execute(
            "SELECT * FROM tbl_course WHERE id_course = ?",
            [id]
        );
        return rows.length ? rows[0] : null;
    }

    async create(courseData) {
        const [result] = await db.execute(
            `INSERT INTO tbl_course (
                course_id_branch, course_name, course_category, 
                course_duration, course_content, course_shedule, course_fee
            ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                courseData.course_id_branch,
                courseData.course_name,
                courseData.course_category,
                courseData.course_duration,
                courseData.course_content,
                courseData.course_shedule,
                courseData.course_fee
            ]
        );
        return result.insertId;
    }

    async update(id, courseData) {
        await db.execute(
            `UPDATE tbl_course SET 
                course_id_branch=?, course_name=?, course_category=?, 
                course_duration=?, course_content=?, course_shedule=?, course_fee=?
            WHERE id_course=?`,
            [
                courseData.course_id_branch,
                courseData.course_name,
                courseData.course_category,
                courseData.course_duration,
                courseData.course_content,
                courseData.course_shedule,
                courseData.course_fee,
                id
            ]
        );
    }

    async delete(id) {
        await db.execute("DELETE FROM tbl_course WHERE id_course=?", [id]);
    }
}

module.exports = new CourseModel();