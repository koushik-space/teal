const http = require('http');
const fs = require('fs') 
const url = require('url');
http.createServer((req, res) => {
    let ta  = url.parse(req.url,true);
    let id  = ta.query.id;

   if(req.method==="GET" && req.url==="/products"){
   res.end( fs.readFileSync("Recipes.json","utf-8"))
   }
 else if (req.method === "POST" && req.url === "/products") {

    let body = "";

    req.on("data", (chunk) => {
        body = body + chunk;
    });

    req.on("end", () => {

        const data = fs.readFileSync("Recipes.json", "utf-8");

        const parsedData = JSON.parse(data);

        const fa = JSON.parse(body);

        parsedData.push(fa);

        fs.writeFile("Recipes.json", JSON.stringify(parsedData), (err, data) => {

            if (err) {
                res.end(JSON.stringify({ message: "error" }));
            }
            else {
                res.end(JSON.stringify({ message: "success" }));
            }

        });

    });
}
else if(req.method ==="GET"&& ta.pathname ==="/products" && id !==undefined ){
    let data  =fs.readFileSync("Recipes.json","utf-8");
    let parsedData = JSON.parse(data)
    let ele =  parsedData.find((e)=>{
        return e.id == id;
     })
     if(ele){
        res.end(JSON.stringify(ele))
     }
        else{
            res.end(JSON.stringify({message:"error"}))
        }

}
})
.listen(3100);