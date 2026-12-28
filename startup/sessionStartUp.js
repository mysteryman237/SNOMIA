const sesssion = require("express-session");
const authSession = require("../authModule/sessionManagement");
const config = require('config')

const secureCookie = process.env.NODE_ENV === 'production';

module.exports = function(){
  return sesssion({
    secret: config.get('myPassword'),
    resave: false,
    saveUninitialized: false,
    store: authSession.store,
    cookie: {
      httpOnly: true,
      secure: secureCookie,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 30
    }
  })
}