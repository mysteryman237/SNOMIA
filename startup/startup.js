const authRouter = require('../authModule/authRoutes');
const userRouter = require('../userModule/userRouts')
const express = require('express')
const session = require('./sessionStartUp');
const {ipLimiter} = require('../authModule/authRateLimit')


module.exports = function(app){
  app.use(ipLimiter)
  app.use(express.json())
  app.use(session())
  app.use('/user', authRouter)
  app.use('/user', userRouter)
}