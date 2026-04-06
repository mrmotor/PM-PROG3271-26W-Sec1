// Id
// Text
// AutorID
// PostID

import mongoose from "mongoose";
const commentSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    text: { type: String, require: true },
    authorId: { type: mongoose.Types.ObjectId, require: true },
    postId: { type: mongoose.Types.ObjectId, require: true },
})

export const Comment = mongoose.model("CommentModel", commentSchema)