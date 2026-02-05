let ex = require("express");
let rt = ex.Router();
let register = require("../Controller/Controller");

rt.post("/api/register",register);

module.exports = rt;