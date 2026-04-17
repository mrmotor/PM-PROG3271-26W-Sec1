// Id
// PostID
// AuthorID

// import db from "mongoose";
import { db } from "../db"

const likeSchema = new db.Schema({
    postId: { type: db.Types.ObjectId, require: true },
    userId: { type: db.Types.ObjectId, require: true },
})

export const LikeModel = db.model("Like", likeSchema)