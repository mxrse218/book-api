const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const db = require('./db');

dotenv.config();

const app = express();
app.use(bodyParser.json());

// ====== GET ALL BOOKS ======
app.get('/books', (req, res) => {
    const query = 'SELECT * FROM books';
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// ====== GET BOOK BY CODE ======
app.get('/books/:code', (req, res) => {
    const bookCode = req.params.code;
    const query = 'SELECT * FROM books WHERE code = ?';

    db.query(query, [bookCode], (err, results) => {
        if (err) return res.status(500).json({ error: err });

        if (results.length === 0) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json(results[0]);
    });
});

// START SERVER
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
