const CRUDModel = require("../Model/CRUD_Model")

const GetAllData=async(req,res)=>{
    try{
        const data=await CRUDModel.find()
       
        
       
        res.status(200).json({
            data:data,
            message:"Fetched Successfully"    
        })
        
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message:"Unable to Fetch"
        })
    }
}
const postData=async(req,res)=>{
    const{name,phone,age,address,gender}=req.body
    try{
        const data=await CRUDModel.create({
            name,
            phone,
            age,
            address,
            gender
        })

        res.status(201).json({
            message:"Added Successfully",
            data:data
        })
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message:"Unable to Post Data"
        })
    }
}
const updataData=async(req,res)=>{
    const {id}=req.params
    const{name,age,phone,gender,address}=req.body
    try{
        const updateData=await CRUDModel.findByIdAndUpdate(id,req.body,{new:true})
        res.status(201).json({
            message:"Updated Successfully",
            data:updataData
        })

    }
    catch(err){
        res.status(500).json(
            {message:"Unable to Update"

            }
        )
    }
}
const deleteData=async(req,res)=>{
    const {id}=req.params
    try{
        const deleteData=await CRUDModel.findByIdAndDelete(id)
        res.status(200).json({
            message:"Deleted Successfully",
            data:deleteData
        })
    }
    catch(err){
        res.status(500).json({
            message:"Unable to Delete Data"
        })
    }
}
const GetSingleData=async(req,res)=>{
    const {id}=req.params
    try{
        const SingleData=await CRUDModel.findById(id)
        res.status(200).json({
            message:"Single Data",
            data:SingleData
        })
    }
    catch(err){
        res.status(500).json({
            message:"Unable to Get Single Data"
        })
    }
}
module.exports={GetAllData,postData,updataData,deleteData,GetSingleData}