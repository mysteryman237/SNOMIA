const authRepo = require('./authRepository')

async function authorization(req, res, next){

   if(req.user.role !== 'admin')
       return res.status(403).send("Access denied");

 return  next()

}
module.exports = { authorization }