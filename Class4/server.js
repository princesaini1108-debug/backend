import express from 'express'
import route from './routes/userRoute.js'


const app = express()

app.use(express.json())
const port = 4000

app.use(route)

app.get("/", (req, res) => {
    res.json( "<h1>welcome to Backend Development</h1>" );
});

app.post("/post", (req, res) => {
    res.json( "<h1>post request is working</h1>" );
});

app.put("/put", (req, res) => {
    res.json( "<h1>put request is working</h1>" );
});

app.listen(port, () => {
    console.log("Server is running on port:", port);
});