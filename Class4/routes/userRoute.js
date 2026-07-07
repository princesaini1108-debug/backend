import express from 'express';
import {getUser} from "../controller/userLogic.js";
import {createUser} from "../controller/userLogic.js"
import {updateUser} from "../controller/userLogic.js"
import {deleteUser} from "../controller/userLogic.js"



const route=express.Router();

route.get("/getuser", getUser);

route.post("/createUser", createUser);

route.put("/updateUser", updateUser);

route.delete("/deleteUser", deleteUser);



export default route;