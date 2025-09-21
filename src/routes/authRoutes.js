import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source.js";
import { User } from "../entities/User.js";
import dotenv from "dotenv";
dotenv.config();
const router = express.Router();

const ACCESS_SECRET = process.env.ACCESS_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;

// routes for auths
router.post("/register", async (req, res) => {
  try{
  const repo = AppDataSource.getRepository(User);
  const { name, email, password, contact } = req.body;
  const existing = await repo.findOneBy({ email });
  //   if (existing) return res.status(400).json({ message: "Email already exists" });
  if (existing) {
    return res.status(400).json({ message: "Email already exist" });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = repo.create({
    name,
    email,
    password: hashed,
    contact
  });
  const registered = await repo.save(user);
  if (registered) {
    res.status(201).json({ message: "user registered successfully" });
  }
}catch(err){
  res.status(500).json({message:"something went wrong",error:err.message});
}
});

router.post("/login",async (req, res) => {
  try{
    const repo=AppDataSource.getRepository(User);
    const{email, password}=req.body;
    const user= await repo.findOneBy({email});
    if(!user) return res.status(400).json({message:"Invalid Credentials"});
    const valid=await bcrypt.compare(password, user.password);
    if(!valid) return res.status(400).json({message:"Invalid Credentials"});
    const UserData={
        name:user.name,
        email:user.email,
        contact:user.contact
    }
    const accessToken=jwt.sign({userId:user.id},ACCESS_SECRET,{expiresIn:"20m"});
    const refreshToken=jwt.sign({userId:user.id},REFRESH_SECRET,{expiresIn:"7d"});
    res.cookie("jid",refreshToken,{httpOnly:true,path:"/refresh_token"});
    res.status(200).json({success:true,accessToken:accessToken,regreshToken:refreshToken,message:"User logged in successfully",data:UserData});
  }catch(err){
      res.status(500).json({message:"something went wrong",error:err.message})
    }
});

// refresh token
router.post("/refresh-token",async (req, res)=>{
    const token=req.cookies.jid;
    if(!token) return res.json({accessToken:""});
    try{
        const payload=jwt.verify(token, REFRESH_SECRET);
        const accessToken=jwt.sign({userId:payload.userId},ACCESS_SECRET,{expiresIn:"20m"});
        res.json({accessToken:accessToken});
    }catch(err){
    return res.json({accessToken:""});
    }
});
export default router;