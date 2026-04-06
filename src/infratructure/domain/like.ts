// Id
// PostID
// AuthorID

import mongoose from "mongoose";
const likeSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    postId: { type: mongoose.Types.ObjectId, require: true },
    authorId: { type: mongoose.Types.ObjectId, require: true },
})

export const Like = mongoose.model("LikeModel", likeSchema)