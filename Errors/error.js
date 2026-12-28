const {logger, dbLogger} = require('./erriorHandling')

module.exports = function(err, req, res, next){
    logger.error(err.message, err)
    dbLogger.info(err.message, err)
    res.status(500).send(err.message)
    console.log(err.message)
}
