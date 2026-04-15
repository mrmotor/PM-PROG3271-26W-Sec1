// Id
// Title
// Description
import { db } from "../db"

const publicSchema = new db.Schema({
    title: { type: String, require: true },
    description: { type: String, require: true },
    // isAdmin: { type: Boolean, require: true },
    // Title: { type: String, require: true },

})

export const PublicModel = db.model("Public", publicSchema);

