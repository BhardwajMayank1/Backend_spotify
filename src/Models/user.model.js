const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    
    username:{
        type:String,
        required:true,
        unique:true,
    },

    email:{
        type:String,
        required:true,
        unique:true,
    },

    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        // when we have two roles....then we use "enum":
        enum:['user','artist'],
        default:'user',
    }
})

const userModel = mongoose.model("User",userSchema)

module.exports = userModel  