const express = require('express');
const app = express();
require('./startup/startup')(app)

const mongoose = require('mongoose');


mongoose.connect('mongodb://localhost:27017/FirstServer')
  .then(() => console.log("Succesfully connceted"))



const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
