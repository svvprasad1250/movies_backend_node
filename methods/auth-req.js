const bodyParser = require("../utils/body-parser");
const writeFile = require("../utils/write-to-file");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

module.exports = async (req, res) => {
    const SECRET_KEY = "mysecretkey";
    if (req.url === "/signup") {
        const body = await bodyParser(req);

        const userExists = req.users.find(
            user => user.email === body.email
        );

        if (userExists) {
            res.writeHead(400, {"content-type":"application/json"});
            return res.end(JSON.stringify({message:"User already exists"}));
        }

        const newUser = {
            id: crypto.randomUUID(),
            name: body.name,
            email: body.email,
            password: body.password,
            mobile: body.mobile,
            darkMode:false
        };

        req.users.push(newUser);
        writeFile("users.json", req.users);
        const token = jwt.sign(
            {id:newUser.id,email:newUser.email},
            SECRET_KEY,
            {expiresIn:"1h"}
        )
        res.writeHead(201, {"content-type":"application/json"});
        return res.end(JSON.stringify({
            userId:newUser.id,
            userName:newUser.name,
            message:"Sign up successfully",
            token,
            darkMode:newUser.darkMode
        }));
    }

    // 🔹 LOGIN
    else if (req.url === "/login") {
        const body = await bodyParser(req);

        const user = req.users.find(
            user =>
                user.email === body.email &&
                user.password === body.password
        );

        if (!user) {
            res.writeHead(401, {"content-type":"application/json"});
            return res.end(JSON.stringify({message:"Invalid credentials"}));
        }
        const token = jwt.sign(
            {id:user.id,email:user.email},
            SECRET_KEY,
            {
                expiresIn:"1h"
            }
        )
        res.writeHead(200, {"content-type":"application/json"});
        return res.end(JSON.stringify({
            userId:user.id,
            userName:user.name,
            message:"Logged in successfully",
            token,
            darkMode:user.darkMode
        }));
    }else{
        res.statusCode=400;
        res.setHeader("content-type","text/json")
        return res.end(JSON.stringify({title:"Not Found",message:"Route not found"}))
    }
};
