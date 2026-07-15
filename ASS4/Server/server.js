import express from "express"
import cors from "cors"
import connectDb from "./Database/mongodb.js";
import router from "./Routes/userRoute.js";
const app=express()

app.use(cors({
    origin:"*",
    methods:['GET','POST','PUT','DELETE']
}))
app.use(express.json());
app.use(router)

const port=4000;

connectDb()

app.listen(port,()=>{
    console.log("server is running on port ",port)
})