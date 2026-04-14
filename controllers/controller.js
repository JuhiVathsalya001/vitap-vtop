const User = require("../models/user"); 
const bcrypt=require("bcrypt");

exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;

        const existingUser = await User.findOne({ username }); 

        if (existingUser) {
            return res.json({ message: "user already exists" });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const userNew = new User({ 
            username,
            password:hashedPassword
        });

        await userNew.save();

        res.json({
            message: "User registered successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Somrthing went wrong" });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body; 

        const user = await User.findOne({ username }); 

        if (!user) {
            return res.json({ success: false, message: "user not found" });
        }
        const iaMatch=await bcrypt.compare(password,user.password);
        if (user.password === password) {
            return res.json({ success: true, message: "Login Successful" });
        } else {
            return res.json({ success: false, message: "Invalid password" });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};