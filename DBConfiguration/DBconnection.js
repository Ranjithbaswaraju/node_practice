const mongoose=require("mongoose")

const dotenv=require("dotenv").config()
const MONGO_URL=process.env.MONGO_URL

const ConnectDB=async()=>{
    try{
        await mongoose.connect(MONGO_URL,{dbName:"Login_PRACTICE"})
        console.log("connected")
    }
    catch(err){
        console.log(err)
    }
}

module.exports=ConnectDB