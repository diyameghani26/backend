const mongoose = require ("mongoose");



async function connectDB(){

    await mongoose.connect('mongodb+srv://yt:sXnBcXFUpItfQyyQ@yt-backend.u9uhrrn.mongodb.net/halley')

    console.log("connected to DB")
}

module.exports = connectDB