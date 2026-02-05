let mg = require("mongoose");

let connection = () => {
    try {
        mg.connect("mongodb://localhost:27017/TechiesDB")
        console.log("Database Connected....")
    } catch (error) {
        console.log(err)
    }
}
module.exports = connection;