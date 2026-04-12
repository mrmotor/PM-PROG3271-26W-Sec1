import mongoose from "mongoose";
// Id
// Title
// Text
// AuthorID
// PublicID
const postSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    title: { type: String, require: true },
    text: { type: String, require: true },
    authorId: { type: mongoose.Types.ObjectId, require: true, ref: "Author" },
    publicId: { type: mongoose.Types.ObjectId, require: true, ref: "Public" },
})

export const Post = mongoose.model("Post", postSchema)