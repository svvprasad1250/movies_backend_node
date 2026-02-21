const jwt = require("jsonwebtoken");
const SECRET_KEY = "mysecretkey";

function verifyToken(req, res){
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.writeHead(401, {"content-type":"application/json"});
        return res.end(JSON.stringify({message:"No token provided"}));
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        return true;
    } catch (err) {
        res.writeHead(401, {"content-type":"application/json"});
        res.end(JSON.stringify({message:"Invalid token"}));
        return false;
    }
}

module.exports = verifyToken;
