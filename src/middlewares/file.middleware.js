const multer=require("multer")


// this middleware is used to handle pdf/file which will be usually a resume
const upload=multer({
    storage:multer.memoryStorage(),
    limits:{
        fileSize:3*1024*1024 // 3MB
    }
})

module.exports=upload