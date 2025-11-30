import jwt from "jsonwebtoken";

export const verifyToken = (req,res,next) => {
    const token = req.cookies.token;
    if(!token){
        console.log("enter void")
        return res.send("no token");
    }
    try {
        console.log("enter here")
        const decoded = jwt.verify(token, process.env.SECRET);
        req.user = decoded;
        console.log(decoded)
        next()
    } catch (error) {
        console.log(error)
    }
}