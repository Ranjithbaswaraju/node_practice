const express=require("express")
const app=express()
const dotenv=require("dotenv").config()
const port=process.env.PORT
const AuthRoutes=require("./Routes/authRoutes")
const ConnectDB = require("./DBconfiguration/dbConnection")
app.use(express.json())

ConnectDB()

app.use("/api/auth",AuthRoutes)

app.listen(port,()=>{
    console.log(`Server Running at ${port}`)
})