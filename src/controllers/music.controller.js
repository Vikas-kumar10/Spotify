const musicModel = require("../model/music.model");
const { uploadFile } = require("../services/storage.services");
const albumModel = require("../model/album.model")
const Jwt = require("jsonwebtoken");

async function createMusic(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  try {
    const decode = Jwt.verify(token, process.env.JWT_SECRET);

    if (decode.role !== "artist") {
      return res.status(403).json({
        message: "You don't have access to create music",
      });
    }

    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const file = req.file;

    if (!file) {
      return res.status(400).json({
        message: "File is required",
      });
    }

    // ✅ Upload file
    const result = await uploadFile(file.buffer.toString("base64"));

    // ✅ Save in DB
    const music = await musicModel.create({
      uri: result.url, // 🔥 FIXED
      title,
      artist: decode.id,
    });

    res.status(201).json({
      message: "Music created successfully",
      music: {
        id: music._id,
        uri: music.uri,
        title: music.title,
        artist: music.artist,
      },
    });
  } catch (error) {
    console.log(error);
    
  }
}

async function createAlbum(req,res) {
  const token = req.cookies.token;

  if(!token){
    return res.status(401).json({
      message:" Unauthorised"
    })

    try {
        const decode = Jwt.verify(token, process.env.JWT_SECRET);

    if (decode.role !== "artist") {
      return res.status(403).json({
        message: "You don't have access to create album",
      });
    }

    const {title ,musics} = req.body;

    const album  = await albumModel.create({
      title,
      artist:decode._id,
      musics: musics,
    })

    res.status(201).json({
      message: "Album is Created",
      album:{
        id: album._id,
        title: album.title,
        artist: album.artist,
        musics: album.musics,
      }
    })

    } catch (error) {
      console.log(error);
      
    }
  }
}

async function getAllMusic (req,res){
    const musics = await musicModel.find()
    res.status(200).json({
      message: "Music fetch successfully",
      musics: musics,
    })
}
module.exports = { createMusic , createAlbum ,getAllMusic};
