import mongoose from "mongoose";

// Id
// Login
// Password
// IsAdmin
const userSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    login: { type: String, require: true },
    password: { type: String, require: true },
    isAdmin: { type: Boolean, require: true },
    // Title: { type: String, require: true },

})

export const User = mongoose.model("UserModel", userSchema);
