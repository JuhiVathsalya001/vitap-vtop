const express=require("express");
const cors=require("cors");
const connectDB=require("./backend/config/db");
const jwt = require("jsonwebtoken");

const app=express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth",require("./backend/routes/route"));

app.get("/",(req,res)=>{
    res.send("API is running");
});

app.get("/api/protected", (req, res) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.json({ message: "No token, access denied" });
  }

  try {
    const decoded = jwt.verify(token, "secretkey");
    res.json({ message: "Protected data", user: decoded });
  } catch (err) {
    res.json({ message: "Invalid token" });
  }
});

app.listen(3000,()=>{
    console.log("server is running on port 3000");
});


