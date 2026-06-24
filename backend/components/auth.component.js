import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import { userSchema } from "../utils/validation.js";
import jwt from "jsonwebtoken"
export const register=async(req,res)=>{
    try {
        const {username,email,password}=req.body
        const data = {
                username,
                email,
                password,
            };

        const result = userSchema.safeParse(data);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                errors: result.error.flatten().fieldErrors,
            });
        }
        const existingUser=await User.findOne({email})
        if(existingUser){
            return res.status(400).json({
                message:"user already exist"
            })
        }
        const hashedPassword = await bcrypt.hash(password,10)
        const user=await User.create({
            username, email, password:hashedPassword
        })
        user.save()
        res.status(200).json({
            message:"user created successfully",
            user
        })

    } catch (error) {
        console.log("error in auth component")
        res.status(400).json({
            message:error.message
        })
    }
}

export const login = async(req,res)=>{
    try {
        const result = loginSchema.safeParse(req.body);
        
        if (!result.success) {
            return res.status(400).json({
                message:"invalid crediantials",
                errors: result.error.flatten().fieldErrors,
            });
        }
        const {email, password}=result.data;
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({
                message:"invalid credentials"
            })
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({
                message:"invalid credentials"
            })
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"24h"})
        const cookieOptions={
            httpOnly:true,
            maxAge:1000*60*60*24
        };

        res.cookie("token",token,cookieOptions)

        return res.status(200).json({success:true,message:"User logged in successfully",user:{
            id:user._id,
            username:user.username,
            email:user.email,
        }});
    } catch (error) {
        return res.status(500).json({success:false,message:"Internal server error"});
    }
}

export const logout = async(req,res)=>{
    try {
        const cookieOptions={
            httpOnly:true,
            expires:new Date(0)
        }
        res.cookie("token","",cookieOptions);
        res.status(200).json({
            success:true,
            message:"Logout successful"
        })
    } catch (error) {
        return res.status(400).json({ message: "Something went wrong" });
    }
}