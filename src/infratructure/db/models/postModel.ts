// Id
// Title
// Text
// AuthorID
// PublicID
import { db } from "../db"

const postSchema = new db.Schema({
    title: { type: String, require: true },
    text: { type: String, require: true },
    created: { type: Date, require: true },
    userId: { type: db.Types.ObjectId, require: true },
    publicId: { type: db.Types.ObjectId, require: true },
})

export const PostModel = db.model("Post", postSchema)