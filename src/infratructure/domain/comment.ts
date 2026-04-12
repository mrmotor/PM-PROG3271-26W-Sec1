// Id
// Text
// AutorID
// PostID

import mongoose from "mongoose";
const commentSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    text: { type: String, require: true },
    userId: { type: mongoose.Types.ObjectId, require: true, ref: "User" },
    postId: { type: mongoose.Types.ObjectId, require: true, ref: "Post" },
})

export const Comment = mongoose.model("Comment", commentSchema)