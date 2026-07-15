import express from "express"
import { Server } from "socket.io";
import {createServer} from "http"
import { Socket } from "dgram";

const app=express();

const port =3000;
const server =createServer(app)

const io=new Server(server,{
    cors:{
        origin:"http://localhost:5173"
    }
})

io.on("connection",(socket)=>{
    console.log("User Connected:",socket.id)

    // socket.emit("message","Aur bhai ki haal hai aaj tere")
    io.emit("sending to all","Hello for all")

    socket.on("prince",(msg)=>{
        console.log(msg)
    })

    socket.on("sendingtoallfrontend",(msg)=>{
        io.emit("receive-message",msg)
    })
})

server.listen(port,()=>{
    console.log(`App is running on port :${port}`)
})