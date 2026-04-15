const User = require("../models/user"); 
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

const multer = require("multer");
const path = require("path");


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/"); 
    },
    filename: function (req, file, cb) {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype === "application/pdf" || file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(new Error("Only PDF/Image allowed"), false);
    }
};
exports.upload = multer({ storage, fileFilter });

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

        res.json({ message: "Credentials updated" });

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
    try {
        const userId = req.user.id;

        const { fullName, dob, phone, address } = req.body;

        await User.findByIdAndUpdate(userId, {
            personalInfo: {
                fullName,
                dob,
                phone,
                address
            }
        });

        res.json({ message: "Personal Info Updated" });

    } catch (err) {
        res.status(500).json({ message: "Error updating" });
    }
};
exports.updateStudentInfo = async (req, res) => {
    try {
        const userId = req.user.id;

        const { regNo, branch, year } = req.body;

        await User.findByIdAndUpdate(userId, {
            personalInfo: {
                regNo,
                branch,
                year
            }
        });

        res.json({ message: "Student Info Updated" });

    } catch (err) {
        res.status(500).json({ message: "Error updating" });
    }
};


exports.updateParentInfo = async (req, res) => {
    const { fatherName, motherName, parentPhone } = req.body;
    await User.findByIdAndUpdate(req.user.id, {
        parentInfo: { fatherName, motherName, parentPhone }
    });
    res.json({ message: "Parent Info Updated" });
};



exports.updateCredentials = async (req, res) => {
    const { wifiId, wifiPassword, collegeEmail } = req.body;
    await User.findByIdAndUpdate(req.user.id, {
        credentials: { wifiId, wifiPassword, collegeEmail }
    });
    res.json({ message: "Credentials Updated" });
};

exports.uploadAssignment = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!req.file) {
            return res.json({ message: "No file uploaded" });
        }

        await User.findByIdAndUpdate(userId, {
            $push: {
                assignments: {
                    fileUrl: req.file.filename
                }
            }
        });

        res.json({ message: "File uploaded successfully" });

    } catch (err) {
        res.status(500).json({ message: "Upload failed" });
    }
};
exports.changePassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.json({ message: "Wrong old password" });

    const hashed = await bcrypt.hash(newPassword, 10);

    user.password = hashed;
    await user.save();

    res.json({ message: "Password Changed" });
};

