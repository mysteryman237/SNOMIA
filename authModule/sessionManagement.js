const connect_mongo = require('connect-mongo');
const config = require('config');


const store = connect_mongo.MongoStore.create({
  mongoUrl: config.get('dbConnect'),
  collectionName: 'sessions',
  ttl: 60 * 30
})
function sessionGate(req){

     function regenerateSesson(){
        return new Promise((resolve, reject) => {
          req.session.regenerate(err => {
              if(err) return reject(err);
              resolve()
            })
         })
       }
    function saveSession(){
      return new Promise((resolve, reject) => {
        req.session.save(err => {
          if(err) return reject(err);
          resolve()
        })
      })
    }
  async function createSession(userId){
     await regenerateSesson()
     req.session.userId = userId;
     await saveSession()
     return req.sessionID;
   }
   function destroySession(session){
    return new Promise((resolve, reject) => {
      store.destroy(session, err => {
        if(err) return reject(err);
        resolve()
      })
    })
   }
   return {createSession, destroySession}
}
module.exports = {store, sessionGate}