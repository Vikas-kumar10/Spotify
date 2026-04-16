const {ImageKit}  = require("@imagekit/nodejs")

const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEkIT_PRIVATE_KEY
})

async function uploadFile(file){
    const result =  await ImageKitClient.files.upload({
            file,
            fileName:"music" + Date.now(),
            folder:"Spotify/music"
        })
    return result;
    
}

module.exports={uploadFile}