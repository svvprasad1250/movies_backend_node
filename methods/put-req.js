const requestBodyparse = require("../utils/body-parser");
const writeTofile = require("../utils/write-to-file")

module.exports = async(req,res)=>{
    let baseUrl = req.url.substring(0,req.url.lastIndexOf("/")+1);
    let id = req.url.split("/")[3]
    const regexV4 = new RegExp(
        /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89aAbB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/
    )
    if(!regexV4.test(id)){
        res.statusCode=400;
        res.setHeader("content-type","text/json")
        return res.end(JSON.stringify({title:"Validation failed",message:"UUID not found"}))
    }
    else if( baseUrl === "/api/movies/" && regexV4.test(id)){
        try{
            let body = await requestBodyparse(req);
            const index = req.movies.findIndex((movie)=>{
                return movie.id === id;
            })
            if(index === -1){
                res.satusCode = 404;
                res.write(
                    JSON.stringify({
                        title:"Not Found",message:"Movie not found"
                    })
                )
                res.end()
            }else{
                req.movies[index] = {id,...body};
                writeTofile("movies.json",req.movies);
                res.writeHead(200,{"content-type":"application/json"});
                res.end(JSON.stringify(req.movies[index]))
            }
        }catch(err){
            console.log(err);
            res.writeHead(400,{"content-type":"application/json"});
            res.end(
                JSON.stringify({
                    title:"Validation Failed",message:"Request body is not valid"
                })
            )
        }
    }
    else{
        res.statusCode=400;
        res.setHeader("content-type","text/json")
        return res.end(JSON.stringify({title:"Not Found",message:"Route not found"}))
    }
}