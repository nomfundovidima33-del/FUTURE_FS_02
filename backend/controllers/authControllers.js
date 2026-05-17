const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.loginAdmin = (req, res) => {

    const { username, password } = req.body;

    const sql = `
        SELECT * FROM admins
        WHERE username = ?
    `;

    db.query(sql, [username], async (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        if(result.length === 0){
            return res.status(401).json({
                message: "Invalid username"
            });
        }

        const admin = result[0];

        const validPassword = await bcrypt.compare(
            password,
            admin.password
        );

        if(!validPassword){

            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: admin.id
            },
            "SECRET_KEY",
            {
                expiresIn: "1h"
            }
        );

        res.json({
            token,
            message: "Login successful"
        });

    });

};