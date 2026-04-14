const user=require("../models/user");
exports.register=async(req,res)=>{
    try{
        const { username,password }=req.body;
        const user=new user({
            username,
            password
        });
        await user.save();
        res.json({
            message: "User registered successfully"
        });
    }
    catch(error){
        console.error(error);
        res.status(500).json({error:"Somrthing went wrong"});
    }
};