import express from "express"
import { createUser, deleteUser, getUser, updateUser } from "../controller/userLogic.js"


const route=express.Router()

// route.post("/createuser", createUser)
// route.get("/getuser",getUser)
// route.put("/updateuser/:userid",updateUser)
// route.delete("/deleteuser/:userid",deleteUser)

route.post("/signup", createUser)




export default route