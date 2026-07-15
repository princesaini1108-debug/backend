import React, { useEffect } from 'react'
import {io} from "socket.io-client"
const socket =io("http://localhost:3000")
const App = () => {
  

  useEffect(()=>{
    socket.on("connect",()=>{
      console.log("User connected:",socket.id)
    })
    socket.on("message",(msg)=>{
      console.log(msg)
    })
    socket.emit("prince","Hello Prince Saini")

    socket.on("sending to all",(data)=>{
      console.log(data)
    })

    socket.emit("sendingtoallfrontend",(msg)=>{
      console.log(msg)
    })
    socket.on("receive-message",(msg)=>{
      console.log(msg)
    })


  },[])
  return (
    <div>App</div>
  )
}

export default App