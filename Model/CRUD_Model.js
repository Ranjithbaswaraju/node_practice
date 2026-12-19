const mongoose=require("mongoose")


const CRUD_Schema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phone: {
        type: String,
        required: true
    },
    gender:{
        type:String,
        enum:["Male","Female","Other"]
    }
},{timestamps:true})

const CRUDModel=mongoose.model("CRUD_Operation",CRUD_Schema)
module.exports=CRUDModel