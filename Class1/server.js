import http from "http";

const port = 3000;

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.end("<h1> Welcome to Backend Server </h1>");
    }
    else if (req.url === "/about") {
        res.end("<h1>this is the About page")
    }
    else if (req.url === "/contact") {
        res.end("<h1>this is the Contact page")
    }
    else if (req.url === "/home") {
        res.end("<h1>this is the home page")
    }else{
        res.end("<h1>no data found<h1/>")
    }
});

server.listen(port, () => {
    console.log("Server is listening on port:", port);
});