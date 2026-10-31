
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config({
    path: "./atlas-credentials.env"
});

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// 1. Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    age: {
        type: Number,
        required: true
    },

    course: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

// 2. Student Model
const Student = mongoose.model("Student", studentSchema);


// 3. CREATE STUDENT - POST
app.post("/api/students", async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student created successfully",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 4. GET ALL STUDENTS - GET
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            total: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 5. GET SINGLE STUDENT - GET
app.get("/api/students/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 6. UPDATE STUDENT - PATCH
app.patch("/api/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 7. DELETE STUDENT - DELETE
app.delete("/api/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 8. MongoDB Connection + Server Start
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "studentDB"
        });

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

startServer();

