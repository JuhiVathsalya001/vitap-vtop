const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    // 🔐 AUTH
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        default: "",
        trim: true
    },
    password: {
        type: String,
        required: true
    },

    // 👤 PERSONAL INFO
    personalInfo: {
        fullName: {
            type: String,
            default: ""
        },
        dob: {
            type: Date
        },
        phone: {
            type: String,
            default: ""
        },
        address: {
            type: String,
            default: ""
        }
    },

    // 🎓 STUDENT INFO
    studentInfo: {
        regNo: {
            type: String,
            default: ""
        },
        branch: {
            type: String,
            default: ""
        },
        year: {
            type: Number
        }
    },

    // 👪 PARENT INFO
    parentInfo: {
        fatherName: {
            type: String,
            default: ""
        },
        motherName: {
            type: String,
            default: ""
        },
        parentPhone: {
            type: String,
            default: ""
        }
    },

    // 🔐 CREDENTIALS (FIXED)
    credentials: {
        wifiId: {
            type: String,
            default: ""
        },
        wifiPassword: {
            type: String,
            default: ""
        },
        collegeEmail: {
            type: String,
            default: ""
        }
    },

    // 📤 ASSIGNMENTS
    assignments: [
        {
            fileUrl: {
                type: String
            },
            uploadedAt: {
                type: Date,
                default: Date.now
            }
        }
    ],

    // 📊 OPTIONAL (VERY USEFUL)
    profileCompleted: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true // ✅ adds createdAt & updatedAt
});

module.exports = mongoose.model('User', userSchema);