const {rateLimit, ipKeyGenerator} = require('express-rate-limit');
const crypto = require('crypto')
const config = require('config')

  function keyGeneration(req){
     const email = req.body?.email;
     if(typeof email === 'string' && email.trim()){
        const normalEmail = email.trim().toLocaleLowerCase();
        const hashedEmail = crypto
                .createHmac('sha256', config.get('rateLimit'))
                .update(normalEmail)
                .digest('hex')
         return `email: ${hashedEmail}`
     }
     return `ip: ${ipKeyGenerator(req.ip, 56)}`
  }
   const commonSettings = {
       standardHeaders: 'draft-8',
        legacyHeaders: false,
        keyGenerator: keyGeneration
   }
    const ipLimiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 50,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        ipv6Subnet: 56,
        message: "Too many request from this ip address, try again after 20min"
    })

    const registerLimit = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 5,
        ...commonSettings,
        message: {error: "Too many register attemps, try again later"}
    })
    const loginLimit = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 5,
        ...commonSettings,
        message: {error: "Too many login attemps, try again later"}
    })
    const passwordResetLimit = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 3,
        ...commonSettings,
        message: {error: "Too many reset attemps, try again later"}
    })
    const passwordUpdatLimit = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 5,
        ...commonSettings,
        message: {error: "Too many attemps for this account, try again later"}
    })

module.exports = {ipLimiter, registerLimit, loginLimit, passwordResetLimit, passwordUpdatLimit}