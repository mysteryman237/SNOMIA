const studentService = require('./studentService');

async function getStudent(req, res, next){
    try{
        const student = await studentService.getStudent(req.user._id);
      return  res.status(200).send(student)
    }catch(err){
        next(err)
    }
}
async function getAllStudents(req, res, next){
    
    try{
        const students = await studentService.getAllStudents();
      return  res.status(200).send(students)
    }catch(err){
        next(err)
    }
}

async function updateStudent(req, res, next){
    try{
        const student = await studentService.updateStudent(req.params.studentId,  req.user._id, req.body);
        return res.status(200).send(student)
    }catch(err){
        next(err)
    }
}
async function adminDeleteStudent(req, res, next){
    try{
        await studentService.deleteStudent(req.params.studentId);
        res.status(200).send("student deactivated");
    }catch(err){
        next(err)
    }
}
module.exports = {getAllStudents, getStudent, updateStudent, adminDeleteStudent};
