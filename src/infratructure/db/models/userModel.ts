// import mongoose from "mongoose";
import { db } from "../db"


// Id
// Login
// Password
// IsAdmin
const userSchema = new db.Schema({
    login: { type: String, require: true },
    password: { type: String, require: true },
    isAdmin: { type: Boolean, require: true },
    lastPostAt: Date,
    lastCommentAt: Date,

    // Title: { type: String, require: true },

})

export const UserModel = db.model("User", userSchema);

