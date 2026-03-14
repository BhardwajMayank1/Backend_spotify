const userModel = require("../Models/user.model")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registerUser(req,res){
     const {username ,email,password ,role="user"}=req.body

     const isUserExist = await userModel.findOne({

        // $or is used to check that same username's user and email's exist or not 

        $or:[
            {username},
            {email}
        ]
     })
     if(isUserExist){
        return res.status(401).json({
            message:'user already exist'
        })
     }
 
    //  hash the password

     const hash = await bcrypt.hash(password,10)

     const user =   await userModel.create({
        username,
        email,
        password:hash,
        role
     })
     const token = jwt.sign({
        // we always use atleast a data which is unique....in this its "id"
        id:user._id,
        role:user.role
     } , process.env.JWT_SECRET)

     res.cookie("token",token)

     res.status(201).json({
        message:"user registered successfully",
        user:{
            id:user._id,
            username : user.username,
            email:user.email,
            role:user.role
        }
     })
}

async function loginUser(req,res){

    const {username , email, password}= req.body

    const user = await userModel.findOne({
        // it's used for login with the help of username and password || emailand password
        $or:[
            {username},
        {email}]
    })

    if(!user){
        return res.status(401).json({
            message:"invalid credentials"
        })
    }

    //  bcrypt.compare : helps to hash the typed pass then compare it to the saved database's password's.  .... helps to compare in login..

    const isPassValid = await bcrypt.compare(password,user.password)

    if(!isPassValid){
        return res.status(401).json({message:"password error"})
    }

    const token = jwt.sign({
        id:user._id,
        role:user.role,
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        message:"user login Successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role,

        }
    })
}

async function logOutUser(req,res){
    res.clearCookie("token")
    res.status(200).json({
        message :'user logout successfully'

    })
}

module.exports={registerUser, loginUser,logOutUser}