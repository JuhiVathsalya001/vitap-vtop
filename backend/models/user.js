const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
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

    
    profileCompleted: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true 
});

module.exports = mongoose.model('User', userSchema);