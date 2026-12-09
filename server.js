const express = require('express');
const mongoose = require('mongoose')
require('dotenv').config();
let app = express()



mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("connected to database")
})
.catch((err)=>{
    console.log(err.message)
})
app.listen(process.env.port,()=>{
    console.log("server is running on port 7871")
})