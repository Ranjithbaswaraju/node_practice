// const express=require("express")
// const port=3100
// const app=express()
// app.use(express.json())

// app.use((req,res,next)=>{
//     console.log(req.url,req.method)
//     next()
// })

// app.listen(port,()=>{
//     console.log(`Server Running at ${port}`)
// })

const express=require("express")
const app=express()
const port=3100
const fs=require("fs")

app.use((req,res,next)=>{
    const data={
        url:req.url,
        method:req.method
    }
    fs.appendFileSync("./logging",JSON.stringify(data))
    next()
})

app.listen(port,()=>{
    console.log(`Server Running at ${port}`)
})