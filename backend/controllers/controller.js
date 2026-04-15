const User = require("../models/user"); 
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        const { username, password, email } = req.body;

        const existingUser = await User.findOne({ username }); 

        if (existingUser) {
            return res.json({ message: "user already exists" });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const userNew = new User({
            username,
            email,
            password: hashedPassword,

            // 👇 Everything else EMPTY
            personalInfo: {},
            studentInfo: {},
            parentInfo: {},
            credentials: {},
            assignments: []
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
            return res.json({ success: false, message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id },
            "secretkey",
            { expiresIn: "1h" }
        );

        res.json({
            success: true,
            message: "Login Successful",
            token
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// exports.authMiddleware = (req, res, next) => {
//     try {
//         const header = req.headers.authorization;

//         if (!header) {
//             return res.status(401).json({ message: "No token" });
//         }

//         const token = header.split(" ")[1]; // Bearer token

//         const decoded = jwt.verify(token, "secretkey");

//         req.user = decoded;

//         next();
//     } catch (err) {
//         res.status(401).json({ message: "Invalid token" });
//     }
// };
exports.getCredentials = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select(
            "username email credentials"
        );

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Error fetching credentials" });
    }
};

exports.updateCredentials = async (req, res) => {
    try {
        const userId = req.user.id;

        const { wifiId, wifiPassword, collegeEmail } = req.body;

        await User.findByIdAndUpdate(userId, {
            credentials: {
                wifiId,
                wifiPassword,
                collegeEmail
            }
        });

        res.json({ message: "Credentials updated ✅" });

    } catch (error) {
        res.status(500).json({ message: "Error updating credentials" });
    }
};

exports.getFullProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "Error fetching profile" });
    }
};


exports.updatePersonalInfo = async (req, res) => {
    res.json({ message: "Personal info updated (dummy)" });
};

exports.updateStudentInfo = async (req, res) => {
    res.json({ message: "Student info updated (dummy)" });
};

exports.updateParentInfo = async (req, res) => {
    res.json({ message: "Parent info updated (dummy)" });
};

exports.uploadAssignment = async (req, res) => {
    res.json({ message: "Upload working (dummy)" });
};

exports.changePassword = async (req, res) => {
    res.json({ message: "Password changed (dummy)" });
};