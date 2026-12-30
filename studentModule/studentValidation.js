const Joi = require('joi');

const studentSchema = Joi.object({
    fullName: Joi.string().min(3).max(80).trim(),
    dob: Joi.date(),
    country: Joi.string().min(3).max(80).trim(),
}).min(1).unknown(false)

function studentValidate(req, res, next){
    const {error, value} = studentSchema.validate(req.body)
    if(error) return res.status(401).send(error.details[0].message);
    req.body = value;
    next();
}
module.exports = {studentValidate}