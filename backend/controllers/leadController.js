const db = require('../config/db');

exports.getLeads = (req, res) => {

    const sql = "SELECT * FROM leads ORDER BY created_at DESC";

    db.query(sql, (err, result) => {
        if(err){
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

exports.createLead = (req, res) => {

    const { name, email, phone, message } = req.body;

    const sql = `
        INSERT INTO leads(name, email, phone, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql,
        [name, email, phone, message],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message: "Lead created successfully"
            });
        }
    );
};

exports.updateLead = (req, res) => {

    const { status, notes } = req.body;

    const sql = `
        UPDATE leads
        SET status = ?, notes = ?
        WHERE id = ?
    `;

    db.query(sql,
        [status, notes, req.params.id],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message: "Lead updated"
            });
        }
    );
};


exports.deleteLead = (req, res) => {

    const sql = "DELETE FROM leads WHERE id = ?";

    db.query(sql,
        [req.params.id],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message: "Lead deleted"
            });
        }
    );
};