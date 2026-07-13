import connectDb from "./database/mongodb.js"
import express from "express"
import router from "./routes/userRoute.js"

const app = express()


const port = 3000
app.use(express.json())
app.use(router)

connectDb()

app.listen(port, ()=>{
    console.log('server is running on port', port)
})