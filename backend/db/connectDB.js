import mongoose from "mongoose"

const connectDB = async () =>{
    try {
        await mongoose.connect("mongodb://localhost:27017/login");
        console.log("connected to mongodb sucessfully")
    } catch (error) {
        console.error(error)
    }
}


export { connectDB }