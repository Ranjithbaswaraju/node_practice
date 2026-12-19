const express=require("express")
const app=express()
const dotenv=require('dotenv').config()
const port=process.env.PORT
const ALLCRUDROUTES=require("./Routes/CRUD_Routes")
const ConnectDB = require("./DBconfiguration/dbConnection")
app.use(express.json())

ConnectDB()

app.use("/api",ALLCRUDROUTES)

app.listen(port,()=>{
    console.log(`Server Running at ${port}`)
})