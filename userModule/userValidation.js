const Joi = require('joi')

const schema = Joi.object({
    fullName: Joi.string().min(3).max(80).trim().required()
}).unknown(false)

function validate(req, res, next){
    const {error, value} = schema.validate(req.body);
    if(error){
        return res.status(400).send(error.details[0].message)
    }
    req.body = value;
   return next()
}
module.exports = {validate}