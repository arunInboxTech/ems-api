const CourseModel = require('../models/courseModel');


class CourseService {
    async getAll() {
        try {
            return await CourseModel.findAll();
        } catch (err) {
            throw err;
        }
    }

    async getById(id) {
        try {
            return await CourseModel.findById(id);
        } catch (err) {
            throw err;
        }
    }
    
    async create(courseData) {
        try {
            const id = await CourseModel.create(courseData);
            return {
                message: "Course Added Successfully",
                id_course: id
            };
        } catch (err) {
            throw err;
        }
    }

    async update(id, courseData) {
        try {
            await CourseModel.update(id, courseData);
            return {
                message: "Course Updated Successfully"
            };
        } catch (err) {
            throw err;
        }
    }

    async delete(id) {
        try {
            await CourseModel.delete(id);
            return {
                message: "Course Deleted Successfully"
            };
        } catch (err) {
            throw err;
        }
    }
}

module.exports = new CourseService();