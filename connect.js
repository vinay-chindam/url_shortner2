const mongoose=require("mongoose")

async function dbConnect(url) {
    await mongoose.connect(url)
    .then(()=>console.log("db connected"))
    .catch((err)=>console.log(err))
    
}

module.exports={
    dbConnect
}