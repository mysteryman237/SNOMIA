const studentRepo = require('./studentRepository')

async function getStudent(parentId){
    const student = await studentRepo.getStudent(parentId)
    if(!student){
        const error = new Error("Student account not found");
        error.statusCode = 401;
        throw error  
    }
    return student
}

async function getAllStudents(){
    const students = await studentRepo.getAllStudents();
     if(!students){
        const error = new Error("no Students");
        error.statusCode = 401;
        throw error  
    }
    return students
}

async function updateStudent(studentId, parentId, details){
    
     const newStudent = await studentRepo.updateStudent(studentId, parentId, details);
     if(!newStudent){
        const error = new Error("Student not found or access denied");
        error.statusCode = 404;
        throw error
     }
    return newStudent;
}
async function deleteStudent(studentId){
    const student = await studentRepo.deleteStudent(studentId);
    if(!student){
        const error = new Error("Student not found");
        error.statusCode = 404;
        throw error
    }
    return student;
}
module.exports = {getStudent, getAllStudents, updateStudent, deleteStudent}