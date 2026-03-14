const musicModel = require('../Models/music.model')


const albumModel = require('../Models/album.model')
const {uploadFile} = require('../services/storage.service')

const jwt = require("jsonwebtoken")



// this api helps to create or upload the music and only artist can access that....

async function createMusic(req,res){

const {title} = req.body
  const file = req.file

//   helps to create music and store it in "imagekit"

  const result = await uploadFile(file.buffer.toString('base64'))

  const music  = await musicModel.create({
    uri:result.url,
    title,
    artist : req.user.id,
  })
  res.status(201).json({
    message:"music created successfully",
    music:{
            id:music._id,
            uri:music.uri,
            title:music.title,
            artist:music.artist
    }    
  })

}


// function to create album

async function createAlbum(req,res){
   
    const {title ,musics}=req.body

     const album  = await albumModel.create({
        title,
        artist: req.user.id,
        musics: musics, 
     })  
     
     console.log(musics)

     res.status(201).json({
        message:"Album created successfully",
        album:{
            id:album._id,
            title:album.title,
            artist:album.artist,
            musics:album.musics,

        }
     })
    
  }

  async function allMusic(req,res){
    // populate helps to find and show details of artists
    // limit ensure ek baar mei bs 2 hi data aaye....
    const musics = await musicModel.find().limit(2).populate('artist')

    res.status(200).json({
        message:"Music Fetched Successfully",
        musics:musics

    })
  }

  async function getAllAlbum(req,res){
    const albums = await albumModel.find().select("title artist").populate("artist")

    res.status(200).json({
        message:"albums fetched successfully",
        albums:albums
    })
  }

  async function getAlbumById(req,res){
    const albumId = req.params.albumId;
    const album =  await albumModel.findById(albumId).populate("artist").populate('musics')
    return res.status(200).json({
        message:"album fetched Successfully",
        album:album
    })
  }



module.exports={createMusic, createAlbum,allMusic , getAllAlbum , getAlbumById}