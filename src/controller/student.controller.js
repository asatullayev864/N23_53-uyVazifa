import pg from "../db/index.js";

class StudentController {
    async createStudent(req, res) {
        try {
            const { name, age, group_id } = req.body;
            const result = await pg.query(
                `INSERT INTO students(name, age, group_id) VALUES($1, $2, $3) RETURNING *`,
                [name, age, group_id]
            );

            res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: result.rows[0]
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }

    async getAllStudents(_req, res) {
        try {
            const result = await pg.query(`
                SELECT students.*, 
                       groups.name AS group_name, 
                       universities.name AS university_name
                FROM students
                JOIN groups ON students.group_id = groups.id
                JOIN universities ON groups.university_id = universities.id
            `);

            res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: result.rows
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }

    async getStudentById(req, res) {
        try {
            const { id } = req.params;
            const result = await pg.query(`
                SELECT students.*, 
                       groups.name AS group_name, 
                       universities.name AS university_name
                FROM students
                JOIN groups ON students.group_id = groups.id
                JOIN universities ON groups.university_id = universities.id
                WHERE students.id = $1
            `, [id]);

            if (result.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Student not found'
                });
            }

            res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: result.rows[0]
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }

    async updateStudent(req, res) {
        try {
            const { name, age, group_id } = req.body;
            const { id } = req.params;

            const result = await pg.query(
                `UPDATE students SET name = $1, age = $2, group_id = $3 WHERE id = $4 RETURNING *`,
                [name, age, group_id, id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Student not found'
                });
            }

            res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: result.rows[0]
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }

    async deleteStudent(req, res) {
        try {
            const { id } = req.params;

            const result = await pg.query(
                `DELETE FROM students WHERE id = $1`,
                [id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Student not found'
                });
            }

            res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: {}
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }
}

export default new StudentController();