const db = require("../config/db");

// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const [rows] = await db.execute("SELECT * FROM tbl_users");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Add a new user
exports.addUser = async (req, res) => {
    const {
        branch_id,
        user_name,
        username,
        password,
        user_email,
        user_phone,
        user_type,
        access_modules
    } = req.body;
    try {
        const [result] = await db.execute(
            `INSERT INTO tbl_users (branch_id, user_name, username, password, user_email, user_phone, user_type, access_modules)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [branch_id, user_name, username, password, user_email, user_phone, user_type, access_modules]
        );
        res.json({ message: "User Added Successfully", id_user: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update a user
exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const {
        branch_id,
        user_name,
        username,
        password,
        user_email,
        user_phone,
        user_type,
        access_modules
    } = req.body;
    try {
        await db.execute(
            `UPDATE tbl_users SET branch_id=?, user_name=?, username=?, password=?, user_email=?, user_phone=?, user_type=?, access_modules=?
             WHERE id_user=?`,
            [branch_id, user_name, username, password, user_email, user_phone, user_type, access_modules, id]
        );
        res.json({ message: "User Updated Successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a user
exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute("DELETE FROM tbl_users WHERE id_user=?", [id]);
        res.json({ message: "User Deleted Successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message   });
    }       
};