const {Resend} = require('resend');
const config = require('config');

const resend = new Resend(config.get('myKey'))

async function sendEmail({to, subject, html}){
   const {data, error} = await resend.emails.send({
    from: config.get('emailFrom'),
    to,
    subject,
    html
   })
   if(error) throw new Error("Failed to deliver email", error.message);
   return data
}
module.exports = {sendEmail}