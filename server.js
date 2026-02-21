
const http = require("http")
const chalk = require("chalk")

const getReq = require("./methods/get-req");
const putReq = require("./methods/put-req");
const postReq = require("./methods/post-req");
const deleteReq = require("./methods/delete-req");
const verifyToken = require("./middlewares/verifyToken");


let movies = require("./data/movies.json")
let users = require("./data/users.json")
// const dotenv = require("dotenv")
// dotenv.config();

const PORT = process.env.PORT || 5001;

const server = http.createServer((req,res)=>{

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers","Content-Type, Authorization");
    if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }

    req.movies = movies;
    req.users = users;
    if (
        req.url.startsWith("/api") &&
        req.url !== "/signup" &&
        req.url !== "/login"
    )
    {
        if (!verifyToken(req, res)) return;
    }
    switch(req.method){
        case "GET":
            getReq(req,res);
            break;
        case "POST":
            if(req.url === "/signup" || req.url === "/login"){
                require("./methods/auth-req")(req,res);
            }else{
                postReq(req,res);
            }
            break;
        case "PUT":
            putReq(req,res);
            break;
        case "DELETE":
            deleteReq(req,res);
            break;
        default:
            res.writeHead(404,{"content-type":"application/json"})
            res.write(JSON.stringify({title:"Not Found",message:"Route not found"}))
            res.end()
    }
})

server.listen(PORT,()=>{
    console.log(chalk.bgMagentaBright(`server is running: ${PORT}`))
})