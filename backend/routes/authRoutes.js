const express = require("express");
const router = express.Router();
const bcrypt =require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const JWT_SECRET = process.env.JWT_SECRET;


router.post("/register",async(req,res)=>{
  console.log('ghjkhlkjljl.....')
  console.log('req.body',req.body);
    const {username,role,password,address,email,contactNumber} = req.body;
    // try{
       if (!username || !email || !password) {
        return res.status(400).json({ message: "username, email and password are required" });
      }
      const existUser = await User.findOne({email:email});
      
      if(existUser.email){
        return res.status(400).json({message:" user already register in system"});
      }

      //  const hashed = await bcrypt.hash(password,10);
      //  console.log('hashed',hashed);
       const user =await User.create({username,role,address,email,contactNumber,password:password},);
       res.status(200).json({message:"user registered",user:user})
    // }catch(error){
    //   // res.status(400).json({message:"user registration failed",error:error});
    //    res.status(400).json({
    //   message: "User registration failed",
    //   error: error.message,              // short reason
    //   stack: process.env.NODE_ENV === "development" ? error.stack : undefined // full trace only in dev
    // });
    // }
});

router.post("/login",async(req,res)=>{
    const {password,email} = req.body;
    try{
        if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }
       const user =await User.findOne({email});
       if(!user){
         return res.status(404).json({message:"user not found",user:user})
       }
       const isMatch =await bcrypt.compare(password,user.password);
       if(!isMatch){
        return res.status(401).json({message:"Invalid password"});
       }
       const token = jwt.sign({id:user.id,role:user.role},JWT_SECRET,{expiresIn: '1h' })
       return res.status(200).json({message:"user login",user:user})
    }catch(error){
      return res.status(500).json({message:"user login failed",error:error.message});
    }
});
module.exports =router;