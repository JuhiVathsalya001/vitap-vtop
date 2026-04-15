const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getCredentials,
    updateCredentials,
    updatePersonalInfo,
    updateStudentInfo,
    updateParentInfo,
    uploadAssignment,
    changePassword,
    getFullProfile,
    upload
} = require("../controllers/controller");

const auth = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);

router.post("/personal", auth, updatePersonalInfo);
router.post("/student", auth, updateStudentInfo);
router.post("/parent", auth, updateParentInfo);

router.get("/credentials", auth, getCredentials);
router.post("/credentials", auth, updateCredentials);

router.post("/upload", auth, upload.single("assignment"), uploadAssignment);

router.post("/change-password", auth, changePassword);

router.get("/profile", auth, getFullProfile);

module.exports = router;