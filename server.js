console.log("Server is running...");
const express = require("express");
const app = express();
const path = require ("path");
const http = require("http");
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
    if(err) {
        console.log("Error:", err);
    } else {
        user = JSON.parse(data);
    }
});
// 1 Kirish code
app.use(express.static("public"));
//app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2 Session code

//BSSR Back-end Server-Side Rendering > view yasashning traditional usuli.
// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routes code
/* app.get("/hello", function(req, res) {
  res.end(`<h1>Hello World</h1>`);
});
app.get("/gift", function(req, res) {
  res.end(`<h1>You are on the Gift page</h1>`);
});
 */
app.post("/create-item", (req, res) => {
    console.log(req.body);
    //console.log(req);
    res.json({ test: "Success" });
});
app.get("/", function (req, res) {
  res.render("harid");
});

app.get("/author", (req, res) => {
  res.render("author", { user: user});
});



const server = http.createServer(app);
let PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});