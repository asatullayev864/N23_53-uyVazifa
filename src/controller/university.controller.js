import pg from "../db/index.js";

class UniversityController {
    async createUniversity(req, res) {
        try {
            const { name } = req.body;
            const university = await pg.query(`
                INSERT INTO universities(name) VALUES($1) RETURNING *`,
                [name]);
            res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: university.rows[0]
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }

    async getAllUniversity(_req, res) {
        try {
            const allUniversity = await pg.query(`SELECT * FROM universities`);
            res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: allUniversity.rows
            });
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }

    async getUniversityById(req, res) {
        try {
            const { id } = req.params;
            const universitiesById = await pg.query(`SELECT * FROM universities WHERE id = $1`,
                [id]);

            if (universitiesById.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'University not found'
                });
            }
            res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: universitiesById.rows[0]
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }

    async updateUniversityById(req, res) {
        try {
            const { name } = req.body;
            const { id } = req.params;
            const updatedUnivirsity = await pg.query(`UPDATE universities SET name = $1 WHERE id = $2 RETURNING *`,
                [name, id]);
            if (updatedUnivirsity.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'University not found'
                });
            }
            res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: updatedUnivirsity.rows[0]
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                message: error.message
            });
        }
    }

    async deletedUniversityById(req, res) {
        try {
            const { id } = req.params;
            const deletedUniversityById = await pg.query(`DELETE FROM universities WHERE id = $1`, [id]);
            if (deletedUniversityById.rowCount === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'University not found'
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

export default new UniversityController();