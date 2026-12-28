const Joi = require("joi");

    const schema = Joi.object({
        fullName: Joi.string().min(3).max(255).required(),
        email: Joi.string().min(5).max(255).required().email().lowercase(),
        password: Joi.string().min(5).max(80).required(),
        consents: Joi.object({
            termsVersion: Joi.string().min(3).max(50).required(),
            privacyVersion: Joi.string().min(3).max(50).required()
        }).required()
    });

function validateRegistration(req, res, next){
    const {error} = schema.validate(req.body)
    if(error) return res.status(400).send(error.details[0].message);
    next();
}
function validateLogin(req, res, next){
    const { error} = Joi.object({
        email: Joi.string().min(5).max(255).required().email().lowercase(),
        password: Joi.string().min(5).max(80).required()
    }).validate(req.body);
 if(error) return res.status(400).send(error.details[0].message);
 next()
}
function validateNewPassword(req, res, next){
    const {error} = Joi.object({
        password: Joi.string().min(5).max(80).required()
    }).validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);
    next()
}

module.exports = {validateRegistration, validateLogin, validateNewPassword};