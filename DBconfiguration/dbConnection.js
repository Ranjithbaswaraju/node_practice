const mongoose=require("mongoose")
const dotenv=require("dotenv").config()
const MONGO_URL=process.env.MONGO_URL

const ConnectDB=async()=>{
    await mongoose.connect(MONGO_URL,{dbName:'CRUD_OPERATIONS'})
    .then((response)=>console.log("connected successfully")).catch((err)=>{console.log("unable to connect")})
}
module.exports=ConnectDB