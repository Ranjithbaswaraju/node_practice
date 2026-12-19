// const http=require("http")
// const port=3100
// const server=http.createServer((req,res)=>{
//     res.write("I am Server")
//     res.end()
// }).listen(port,()=>console.log("Server running "))


const http=require("http")
const axios=require("axios")
const { response } = require("express")
const port=3100
const server=http.createServer((req,res)=>{
    axios.get("https://fakestoreapi.com/products")
    .then((response)=>{
        res.write(JSON.stringify(response.data))
        res.end()
    })
})
server.listen(port,()=>console.log("Server running"))