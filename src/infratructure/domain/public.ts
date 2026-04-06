import mongoose from "mongoose";
// Id
// Title
// Description
const publicSchema = new mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    title: { type: String, require: true },
    description: { type: String, require: true },
    // isAdmin: { type: Boolean, require: true },
    // Title: { type: String, require: true },

})

export const Public = mongoose.model("PublicModel", publicSchema);
