const winston = require('winston')
    require('winston-mongodb')
const config = require('config')

const environment = process.env.NODE_ENV;
if (!['development', 'production', 'test'].includes(environment)) {
    throw new Error('Invalid or missing NODE_ENV');
}

const ERRORLOG_DB_URL = process.env.NODE_ENV === 'development' ? 'mongodb://localhost:27017/FirstServer' :
                                                        config.get('dbConnect')
const logger = winston.createLogger({
    level: 'error',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.File({
            filename: 'Errors/errorLog.file',
            maxsize: 5 * 1024 * 1024,
            maxFiles: 5
        })
    ],
    exceptionHandlers: [
        new winston.transports.File({
            filename: 'Errors/exception.file'
        })
    ],
    rejectionHandlers: [
        new winston.transports.File({
            filename: 'Errors/rejectionHandler.file'
        })
    ],
    exitOnError: true
})
const dbLogger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.MongoDB({
            db: ERRORLOG_DB_URL,
            collection: 'app-log',
            expireAfterSeconds: 86400 * 30,
            tryReconnect: true
        })
    ]
})


module.exports = {logger, dbLogger}