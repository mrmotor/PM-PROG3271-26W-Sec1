// Id
// PostID
// AuthorID

import mongoose from "mongoose";
const likeSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    postId: { type: mongoose.Types.ObjectId, require: true, ref: "Post" },
    authorId: { type: mongoose.Types.ObjectId, require: true, ref: "Author" },
})

export const Like = mongoose.model("Like", likeSchema)