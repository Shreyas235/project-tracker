const pool = require("../config/db");

const getProjects = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM projects");
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Database error" });
    }
};

const addProject = async (req, res) => {
    try {
        const { name, status } = req.body;
        const [result] = await pool.query(
            "INSERT INTO projects (name, status) VALUES (?, ?)",
            [name, status]
        );
        res.status(201).json({ id: result.insertId, name, status });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Database error" });
    }
};

const deleteProject = async (req, res) => {
    try {
        const [result] = await pool.query(
            "DELETE FROM projects WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Project not found" });
        }

        res.json({ message: "Deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Database error" });
    }
};

const updateProject = async (req, res) => {
    try {
        const { name, status } = req.body;
        const [result] = await pool.query(
            "UPDATE projects SET name = ?, status = ? WHERE id = ?",
            [name, status, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Project not found" });
        }

        res.json({ id: Number(req.params.id), name, status });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Database error" });
    }
};

module.exports = { getProjects, addProject, deleteProject, updateProject };