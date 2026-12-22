const express = require('express');
const mongoose = require('mongoose');
const db = require('./Week4Lab');

const app = express();
const fs= require('fs')
// Built-in middleware for parsing form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

// Start server
const PORT = 5000;

app.get('/about', function (req, res) {
    res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', function (req, res) {
    res.send(req.params);
});

app.get('/GetStudents', (req, res) => {
    fs.readFile('./Students.json', 'utf8', (err, data) => {

        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }

        res.status(200).json({
            status: true,
            statusCode: 200,
            requestedAt: new Date().toISOString(),
            requestUrl: req.originalUrl,
            requestMethod: req.method,
            studentData: JSON.parse(data)
        });
    });
});

// Insert multiple employee records
app.post('/insertMany', async (req, res) => {
    try {
        const result = await db.insertMany();

        res.status(201).json({
            message: 'Employees inserted successfully',
            data: result
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

app.get('/findFemalesOver30', async (req, res) => {
    try {
        const result = await db.findFemalesOver30();
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/countDocuments', async (req, res) => {
    try {
        const count = await db.countDocuments();
        res.json({ totalEmployees: count });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.put('/updateManyPersons', async (req, res) => {
    try {
        const result = await db.updateManyPersons();
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.delete('/deleteManyPersons', async (req, res) => {
    try {
        const result = await db.deleteManyPersons();
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

const password = encodeURIComponent(process.env.MONGO_PASSWORD)
    .replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16));

const MONGO_URI =
    `mongodb+srv://akthanjina126_db_user:${password}@cluster0.mtprrhs.mongodb.net/Week5Employees`;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(PORT, '127.0.0.1', () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error(err.message);
    });