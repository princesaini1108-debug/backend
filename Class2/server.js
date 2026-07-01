import express from "express"
const app=express()

const port=4000

// app.get("/",(req,res)=>{
//     res.send("<h1>Welcome to backend ...")
// })


// app.get("/about",(req,res)=>{
//     res.send("<h1>this is the about page ...")
// })

// app.get("/page/job",(req,res)=>{
//     res.send("<h1>this the job page ...")
// })


// app.get("/page/contact",(req,res)=>{
//     res.send("<h1>this is the job contact...")
// })

// app.listen(port,()=>{
// console.log("server is runnong in port : ",port);

// })

app.get("/getStudents",(req,res)=>{
    res.json
})