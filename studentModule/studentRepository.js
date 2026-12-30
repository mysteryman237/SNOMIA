const Student = require('../models/studentModel')
const mongoose = require('mongoose');

async function getStudent(parentId){
    return Student.find({parentId, isActive: true})
}


async function getAllStudents(){
    return Student.find();
}


async function updateStudent(studentId, parentId, credential){

 if(!mongoose.isValidObjectId(studentId)){
     const error = new Error("Invalid student identifier");
    error.code = "INVALID_STUDENT_ID";
    throw error;
 }
let newData = {};
const data = ['fullName', 'dob', 'country', 'photo'];
data.forEach(field => {
    if(credential[field] !== undefined)
        newData[field] = credential[field];
})
//check for empty request
if(Object.keys(newData).length === 0) return null;
 return Student.findOneAndUpdate({_id: studentId, parentId: parentId, isActive: true}, 
    {$set: newData},
    {returnDocument: 'after', runValidators: true}
    )
}


// Only admin delete
async function deleteStudent(studentId){
    if(!mongoose.isValidObjectId(studentId)){
         const error = new Error("Invalid student identifier");
    error.code = "INVALID_STUDENT_ID";
    throw error;
    }
    return Student.findOneAndUpdate({_id: studentId, isActive: true}, 
        {$set : {isActive : false, deletedAt: new Date()}},
        {runValidators: true}
    )
}
module.exports = {getStudent, getAllStudents, updateStudent, deleteStudent}