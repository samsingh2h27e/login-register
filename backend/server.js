import express from "express";
import bodyParser from "body-parser";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import env from "dotenv";
import { connectDB } from "./db/connectDB.js";
import { User } from "./db/user.model.js";
import cors from 'cors';
import {verifyToken} from './authRoutes/verifyToken.js';

env.config();
const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

const options = {
    httpOnly: true,
    secure: false,
    maxAge: 7 * 24 * 60 * 60 * 1000,
}

app.use(bodyParser.json());
app.use(cookieParser());

const cookieOptions = {
    httpOnly: true,
    secure: false
};

// DB connect
await connectDB();


app.get("/",verifyToken , (req, res) => {
    user = req.user
    if(!user){
        return res.send("no token")
    }
    res.send(req.user)
});

app.post("/login", async (req, res) => {
    const {email,password} = req.body;
    const user = await User.findOne({email:email,password:password})
    if(!user){
        res.send("user not found")
    }else{
        console.log("enter")
        const token = jwt.sign({id : user._id},process.env.SECRET,{ expiresIn: "7d" })
        res.cookie("token",token,options)
    }
    // console.log(user)
    return res.status(202).send("user")
});

app.post("/register", async (req, res) => {
    const newUser = await User.create(req.body)
    
    res.status(201).send("newUser")
});

app.listen(3000, () => console.log("Server running on port 3000"));
