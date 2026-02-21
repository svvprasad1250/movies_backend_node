
const fs = require("fs");
const path = require("path");

module.exports=(filepath,data)=>{
    try{
        fs.writeFileSync(
            path.join(__dirname,"..","data",filepath),JSON.stringify(data,null,4)
        )
    }catch(err){
        console.log(err)
    }
}