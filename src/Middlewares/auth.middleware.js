const jwt = require('jsonwebtoken')

async function authArtist(req,res,next){
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({message:"unauthorized" })
    }
    try {
     const decoded = jwt.verify( token ,process.env.JWT_SECRET)

    //  role base authorization
     
     if(decoded.role!=="artist"){
        return res.status(401).json({message:"you are not a artist"})
     }
      
    //  we create a new property in req jiska naam hoga "user" jiski value hungi vo saari values jo ki hume decoded se milinge .. like id , artist nd all
      req.user =decoded

    //  next is compulasry to use to make forward a api request 
     next()
     
    } catch (error) {
        console.log(error)
        return res.status(401).json({message:"forbidden"})
    }
}

async function authUser(req,res,next){
 const token = req.cookies.token
 if(!token){
    return res.status(401).json({message:"unauthorized user"})
 }
 try {

    const decoded = jwt.verify(token , process.env.JWT_SECRET)
    if(decoded.role!=='user'&& decoded.role!=='artist'){
        return res.status(401).json({message:"you don't have access"})
    }
    req.user = decoded
    next()
    
 } catch (error) {
    console.log(error)
    return res.status(401).json({message:'forbidden'})
 }
}

module.exports ={authArtist,authUser}