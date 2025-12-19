const mongoose = require('mongoose');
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
    password: {
        type: String,
        required: true
    },
    dept: {
        type: String,
        required: false
    },
    age: {
        type: Number,
        required: false
    }
}, { timestamps: true })
const StudentModel = mongoose.model('Student', studentSchema);
const studentModel = StudentModel;
module.exports = studentModel;