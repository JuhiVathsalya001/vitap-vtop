const express=require("express");
const cors=require("cors");
const connectDB=require("./config/db");

const app=express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth",require("./routes/route"));

app.get("/",(req,res)=>{
    res.send("API is running");
});

app.listen(3000,()=>{
    console.log("server is running on port 3000");
});
