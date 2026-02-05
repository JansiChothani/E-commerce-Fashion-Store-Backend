let user = require("../Schema/Schema");

let register = async (req,res) => {
    try {
        let {fname,lname,age,city,phone_no,email,password} =req.body;
        let NewUser = new user({
            fname,
            lname,
            age,
            city,
            phone_no,
            email,
            password
        })
        let data = await NewUser.save();
        res.send({
            message:"Successfully Registered",
            data:data,
        })
    } catch (error) {
        res.send({
            message:"Registration Failed",
            error:error.message,
        })
    }
}
module.exports = register;