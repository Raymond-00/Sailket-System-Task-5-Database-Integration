const express = require('express')
const app = express();
const pool = require('./db');
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: 'User API is running' })
});

// app.listen(PORT, () => {
//     console.log(`Server running on http:??localhost:${PORT}`);
// });

// let users = []
// let nextId = 1;

app.post('/users', async (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({ error: 'name, email and age are required'});
    }

    try{
        const [result] = await pool.query(
            'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
            [name, email, age]
        );
        res.status(201).json({id: result.insertId, name, email, age});
    }
    catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({error: 'Email already exists'})
        }
        console.error(err)
        res.status(500).json({error: 'Database error'})
    }
});

app.get('/users', async (req, res) => {
    try{
        const [rows] = await pool.query('SELECT * FROM users');
        res.json(rows);
    }
    catch (err){
        console.error(err);
        res.status(500).json({error: 'Database error'});
    }

})

app.get('/users/:id', async (req, res) => {
    try{
        const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
        if (rows.length === 0){
            return res.status(404).json({error:'User not found'});
        }
        res.json(rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({error: 'Database error'});
    }
});

app.put('/users/:id', async (req, res) => {
    const {name, email, age} = req.body;
    try{
        const [result] = await pool.query(
            'UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email), age = COALESCE(?, age) WHERE id = ?',
            [name ?? null, email ?? null, age ?? null, req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({error:'User not found'})
        }
        const [rows] = await pool.query('SELECT * FROM Users WHERE id = ?', [req.params.id]);
        res.json(rows[0]);
    }
    catch(err){
        if (err.code === 'ER_DUP_ENTRY'){
            return res.status(404).json({error:'Email already exists'});
        }
        console.error(err);
        React.status(500).json({error:'Database error'})
    }
})

app.delete('/users/:id', async (req, res) => {
    try{
        const [result] = await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0){
            return res.status(404).json({error: 'User not found'})
        }
        res.status(204).send()
    }
    catch (err){
            console.error(err);
            res.status(500).json({error:'Database error'})
        }
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})