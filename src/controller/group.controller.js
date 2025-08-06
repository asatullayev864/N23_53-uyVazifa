import pg from "../db/index.js";

class GroupController {
    async createGroup(req, res) {
        try {
            const { name, university_id } = req.body;
            const result = await pg.query(
                `INSERT INTO groups(name, university_id) VALUES($1, $2) RETURNING *`,
                [name, university_id]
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

    async getAllGroups(_req, res) {
        try {
            const result = await pg.query(`
                SELECT groups.*, universities.name as university_name
                FROM groups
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

    async getGroupById(req, res) {
        try {
            const { id } = req.params;
            const result = await pg.query(
                `SELECT groups.*, universities.name as university_name
                 FROM groups
                 JOIN universities ON groups.university_id = universities.id
                 WHERE groups.id = $1`,
                [id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Group not found'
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

    async updateGroup(req, res) {
        try {
            const { name, university_id } = req.body;
            const { id } = req.params;

            const result = await pg.query(
                `UPDATE groups SET name = $1, university_id = $2 WHERE id = $3 RETURNING *`,
                [name, university_id, id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Group not found'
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

    async deleteGroup(req, res) {
        try {
            const { id } = req.params;

            const result = await pg.query(
                `DELETE FROM groups WHERE id = $1`,
                [id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Group not found'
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

export default new GroupController();