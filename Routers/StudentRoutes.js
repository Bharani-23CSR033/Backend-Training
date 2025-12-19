const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
router.use(express.json());
const studentModel = require('../Models/StudentModel');

router.get('/students', async (req, res) => {
    res.send(students);
    console.log("GET Request Received");
})

router.post('/add', async (req, res) => {
    try {
        const { name, email, dept, age } = req.body;
        const newStudent = new studentModel({
            name,
            email,
            dept,
            age
        })
        await newStudent.save();
        res.send(newStudent);
    } catch (error) {
        res.send(error);
    }
})

router.put('/replace/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    index = students.findIndex((items) => {
        return items.id == id;
    })

    students[index] = { name };
    res.send(students);
});

router.delete('/delete/:id',async (req, res) => {
    try {
        const id = req.params.id;
        // students.pop(students.id)
        // res.send(`Student with id ${id} deleted`);
        const deleted = await studentModel.findByIdAndDelete(id);
        res.send(`Student with id ${id} deleted`); 
    } catch (error) {
        res.status(500).send(error);
    }




});


module.exports = router;