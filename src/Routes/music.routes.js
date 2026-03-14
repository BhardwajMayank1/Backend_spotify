const express = require('express')
const musicController = require("../controllers/music.controller")
const authMiddleware = require('../Middlewares/auth.middleware')
const multer = require('multer')

const upload = multer({
    Storage:multer.memoryStorage()
})

const router = express.Router()

router.post("/upload",upload.single("music"),authMiddleware.authArtist,musicController.createMusic)

router.post("/album", authMiddleware.authArtist,musicController.createAlbum)

router.get("/", authMiddleware.authUser,musicController.allMusic)

router.get("/Albums", authMiddleware.authUser,musicController.getAllAlbum)

router.get("/Albums/:albumId", authMiddleware.authUser,musicController.getAlbumById)

module.exports = router