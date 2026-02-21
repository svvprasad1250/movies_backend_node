const requestBodyparse = require("../utils/body-parser");
const writeTofile = require("../utils/write-to-file")
const crypto = require("crypto");

module.exports = async(req,res)=>{
    if(req.url === "/api/movies"){
        try{
            let body = await requestBodyparse(req)
            body.id = crypto.randomUUID();
            req.movies.push(body)
            writeTofile("movies.json",req.movies)
            res.writeHead(201,{"content-type":"application/json"});
            res.end(JSON.stringify(body));
        }catch(err){
            console.log(err);
            res.writeHead(400,{"content-type":"application/json"});
            res.end(
                JSON.stringify({
                    title:"Validation Failed",message:"Request body is not valid"
                })
            )
        }
    }else{
        res.statusCode=400;
        res.setHeader("content-type","text/json")
        return res.end(JSON.stringify({title:"Not Found",message:"Route not found"}))
    }
}