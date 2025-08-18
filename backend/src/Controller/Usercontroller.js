import httpStatus from "http-status";
import{User} from "../Models/UserModel.js";
import bcrypt, {hash} from "bcrypt";

import crypto from "crypto";
import { Meeting } from "../Models/MeetingModel.js";

//This file contains the user controller functions for login and registration
//It handles user authentication and creation of new users
//login function to authenticate user
//It checks if the user exists and if the password matches
//If successful, it generates a token for the user
const login = async(req,res) => {
    const {username , password} = req.body;

    if(!username || !password){
        return res.status(400).json({message:"Please Provide correct username or password"});
    }


    try{
        const user = await User.findOne({username});
        if(!user){
            return res.status(httpStatus.NOT_FOUND).json({message : "User not Found"});
        }


        let ispasswordMatch = await bcrypt.compare(password , user.password);
        if(ispasswordMatch){
            let token = crypto.randomBytes(20).toString("hex");

            user.token = token;
            await user.save();
            return res.status(httpStatus.OK).json({token : token});
        }
        else{
            return res.status(httpStatus.UNAUTHORIZED).json({message: "Invalid username and password"});
        }
    }
    catch (e){
        return res.status(500).json({message :`Something went wrong ${e}`});
    }
}




//register function to create a new user
const register  = async(req , res) => {
    const{name , username , password} = req.body;

    try{
        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message : "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new User({
            name : name,
            username: username,
            password :hashedPassword
        });

        await newUser.save();

        res.status(httpStatus.CREATED).json({message :"User Registered"});
    }
    catch (e) {
        res.json({message : `Something went wrong ${e}`});
    }
}


const getUserHistory = async(req ,res) =>{
    const {token} = req.query;

    try{
        const user = await User.findOne({token: token});
        const meetings = await Meeting.find({user_id : user.username})
        res.json(meetings);
    }
    catch(e){
       res.json({ message: `something went wrong ${e}` });

    }
}

const addToHistory = async(req ,res)=>{
    const {token , meeting_code} = req.body;

    try{
        const user = await User.findOne({token : token});

        const newMeeting = new Meeting({
            user_id: user.username,
            meetingCode: meeting_code
        })

        await newMeeting.save();

        res.status(httpStatus.CREATED).json({message:"Added code to history "});

    }
    catch(e){
        res.json({message:`something went wrong ${e}`});
    }
}


export {login , register, getUserHistory ,addToHistory};