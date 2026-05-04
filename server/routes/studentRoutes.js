const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const auth = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const multer = require('multer');

// Simple multer setup for profile pics
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
});

const upload = multer({ storage: storage });

// Create Student
router.post('/', [
    auth,
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('age').isNumeric().withMessage('Age must be a number'),
    body('course').notEmpty().withMessage('Course is required')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { name, email, age, course, profilePic } = req.body;
        const newStudent = new Student({ name, email, age, course, profilePic });
        const savedStudent = await newStudent.save();
        res.json(savedStudent);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Upload Profile Picture
router.post('/upload', auth, upload.single('image'), (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ msg: "No file uploaded" });
        res.json({ imageUrl: `http://localhost:4000/uploads/${req.file.filename}` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all students with search and pagination
router.get('/', async (req, res) => {
    try {
        const { search, page = 1, limit = 5 } = req.query;
        let query = {};
        
        if (search) {
            query = {
                $or: [
                    { name: { $regex: search, $options: 'i' } },
                    { course: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const students = await Student.find(query)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .exec();

        const count = await Student.countDocuments(query);

        res.json({
            students,
            totalPages: Math.ceil(count / limit),
            currentPage: page
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get student by ID
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ msg: "Student not found" });
        res.json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update student
router.put('/:id', auth, async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedStudent);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete student
router.delete('/:id', auth, async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ msg: "Student deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Analytics Dashboard (Bonus)
router.get('/dashboard/stats', async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();
        const courseStats = await Student.aggregate([
            { $group: { _id: "$course", count: { $sum: 1 } } }
        ]);
        res.json({ totalStudents, courseStats });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
