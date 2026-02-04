const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config({path:'./config.env'})

const port = process.env.PORT
console.log(port);


mongoose.connect('mongodb://localhost:27017').then(()=>{
    console.log(" DB Connected! ");

}).catch((err)=>{
    console.log(err.message);
})