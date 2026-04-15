// Id
// Text
// AutorID
// PostID

import { db } from "../db"

const commentSchema = new db.Schema({
    text: { type: String, require: true },
    created: { type: Date, require: true },
    userId: { type: db.Types.ObjectId, require: true, ref: "User" },
    postId: { type: db.Types.ObjectId, require: true, ref: "Post" },
})

export const CommentModel = db.model("Comment", commentSchema)