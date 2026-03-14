const mongoose = require('mongoose')


const musicSchema = new mongoose.Schema({
    uri:{
        type:String,
        required:true,
    },
     
    title:{
        type:String,
        required:true,
    },
    artist:{
        // helps to find that particular user id
        type:mongoose.Schema.Types.ObjectId,
        // ref is a name of user collection so its "user" 
        // const userModel = mongoose.model("User",userSchema)
        ref:"User",
        required:true
    },
})

const musicModel = mongoose.model("music",musicSchema)
module.exports = musicModel