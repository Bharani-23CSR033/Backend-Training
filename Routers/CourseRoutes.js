const express=require('express');
const router=express.Router();
const mongoose = require('mongoose');
router.use(express.json());

//id,title,price

const courseSchema = new mongoose.Schema({
    id:{
        type:Number,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    }
})
const CourseModel = mongoose.model('Course', courseSchema);
const courseModel = CourseModel;
router.get('/courses', (req, res) => {
    res.send(courses);
    console.log("GET Request for Courses Received");
});


router.post('/add',async (req,res)=>{
    try{const{id,title,price } = req.body;
    const newStudent = new studentModel({
        id,
        title,
        price
    })
    await newCourse.save(); //to save data to mongodb
    courses.push({
        id: newCourse._id.toString(),
        title: newCourse.title,
        price: newCourse.price,
        age: newStudent.age
    });
    res.send(newCourse);
}catch(error){
    res.send(error);}
})


module.exports = router;