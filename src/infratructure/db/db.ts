// import mongoose from "mongoose";
import "dotenv/config";

const db = require("mongoose")

const uri: string = process.env.MONGO_URI ?? "";

const connectDB = async () => {
    console.log(uri);
    try {
        await db.connect(uri);
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection fail: ", error);
    }
};

export { db, connectDB }