import { PublicModel } from "../models/publicModel"
// import "mongoose";

// var mongoose = new Mongoose();

const getCount = async () => {
    try {
        return await PublicModel.estimatedDocumentCount()

    } catch (error) {
        console.log(error);
        throw error;
    }
}


const getPublic = async (publicId: string) => {
    try {
        return await PublicModel.findById(publicId);

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getAllPublics = async () => {
    try {
        return await PublicModel.find()

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const createPublic = async (title: string, description: string) => {
    try {
        return await PublicModel.create({
            title,
            description,
        })

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const updatePublic = async (id: string, title: string, description: string) => {
    try {
        const publicRecord = await PublicModel.findById(id)
        if (!publicRecord) throw new Error("Public not found");
        publicRecord.title = title;
        publicRecord.description = description;
        return await publicRecord.save();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const deletePublic = async (id: string) => {
    try {
        const publicRecord = await PublicModel.findById(id);
        // const user = await 
        if (!publicRecord) throw new Error('Public not found');
        await publicRecord.deleteOne();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

export default { getPublic, getAllPublics, createPublic, updatePublic, deletePublic, getCount }