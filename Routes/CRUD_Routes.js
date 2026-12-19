const express=require("express")
const { GetAllData, postData, updataData, deleteData, GetSingleData } = require("../Controllers/CRUD_Controller")
const router=express.Router()

router.get('/getAll',GetAllData)
router.post('/postData',postData)
router.put('/putData/:id',updataData)
router.delete('/deleteData/:id',deleteData)
router.get('/getSingle/:id',GetSingleData)

module.exports=router