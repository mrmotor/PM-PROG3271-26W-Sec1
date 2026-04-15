import { PublicModel } from "../models/publicModel"
// import "mongoose";

// var mongoose = new Mongoose();

const getPublic = async (publicId: 'UUID') => {
    return await PublicModel.findById(publicId);
}

const getAllPublics = async () => {
    return await PublicModel.find()
}

const createPublic = async (title: string, description: string) => {
    return await PublicModel.create({
        title,
        description,
    })
}

const updatePublic = async (id: 'UUID', title: string, description: string) => {
    const publicRecord = await PublicModel.findById(id)
    if (!publicRecord) throw new Error("Public not found");
    publicRecord.title = title;
    publicRecord.description = description;
    return await publicRecord.save();
}

const deletePublic = async (id: 'UUID') => {
    const publicRecord = await PublicModel.findById(id);
    // const user = await 
    if (!publicRecord) throw new Error('Public not found');
    await publicRecord.deleteOne();
}

export { getPublic, getAllPublics, createPublic, updatePublic, deletePublic }