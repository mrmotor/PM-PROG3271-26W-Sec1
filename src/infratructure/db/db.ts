import mongoose from "mongoose";
import "dotenv/config";

const uri: string = process.env.MONGO_URI ?? "";

const connectDB = async () => {
    //   console.log(uri);
    try {
        await mongoose.connect(uri);
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection fail: ", error);
    }
};

module.exports = connectDB;
