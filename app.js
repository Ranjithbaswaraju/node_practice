const port=3100
const http=require('http')
const fs=require("fs")
const server=http.createServer((req,res)=>{
    // const data=fs.readFileSync('./hello.txt','utf-8')
    // console.log(data)
    // res.write(data)
    // res.end()

    const data=fs.writeFileSync('./hello.txt','bye')
    console.log(data)
}).listen(port,()=>console.log("Server Running"))