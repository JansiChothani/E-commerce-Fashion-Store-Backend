let ex = require("express");
let app = ex();
let connection = require("./Connection/Connection")
let cors = require("cors");
let rt = require("./Router/Router");

app.use(ex.json());
app.use(cors());
app.use(rt);

app.listen(5000, () =>{
    console.log("Server is running on port 5000");
})

connection();