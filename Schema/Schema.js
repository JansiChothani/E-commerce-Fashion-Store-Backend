let mg = require("mongoose");

let MySchema = new mg.Schema({
    fname: String,
    lname: String,
    age: Number,
    city: String,
    phone_no: Number,
    email: {
        type: String,
        Unique: true
    },
    password: String,

}) 
let user = new mg.model("Users",MySchema);

module.exports = user;