//console.log("Signup API hit");

const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const signup = async (req, res) => {
    try{
        const {name, email, password,phone} = req.body;

        //check existiing user
        const userExists = await User.findOne({ email});
        if(userExists){
            return res.status(400)
            .json({message: "User already exists"});
        }

        //hash password
        const user = new User({name, email, password, phone});
        user.password = await bcrypt.hash(password, 10);
        //save user
        await user.save();
        return res.status(201)
        .json({
            message: "User created successfully",
            success: true,
        })
    }
    catch(error){
        res.status(500)
        .json({
            message: "Internal server error",
            success: false,
        })
    }
}

const login = async (req, res) => {
    try{
        const {email, password} = req.body;

        //check existiing user
        const userExists = await User.findOne({ email});
        const errorMsg = "Auth failed email or password is incorrect";
        if(!userExists){
            return res.status(403)
            .json({message: errorMsg, success: false});
        }
        const isPassword = await bcrypt.compare(password, userExists.password);
        if(!isPassword){
            return res.status(403)
            .json({message: errorMsg, success: false});
        }

        const jwtToken = jwt.sign(
            {email: userExists.email, _id: userExists._id},
            process.env.JWT_SECRET,
            {expiresIn: "24h"}
        )

        res.status(201)
            .json({
                message: 'Login successfully',
                success:true,
                token: jwtToken,
                email,
                name: userExists.name
            })
        
    }
        
    catch(error){
        res.status(500)
        .json({
            message: "Internal server error",
            success: false,
        })
    }
}

module.exports = {signup, login};
