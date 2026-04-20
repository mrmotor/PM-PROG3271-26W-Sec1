import { PostModel } from "../models/postModel"

const getCount = async () => {
    try {
        return await PostModel.estimatedDocumentCount()

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getCountByUser = async (userId: string) => {
    try {
        return await PostModel.countDocuments({ userId: userId })

    } catch (error) {
        console.log(error);
        throw error;
    }
}


const getPost = async (_id: string) => {
    try {
        return await PostModel.findOne({ _id: _id })

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getPostsByUser = async (userId: string) => {
    try {
        return await PostModel.find({ userId: userId })

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getPostsByPublic = async (publicId: string) => {
    try {
        return await PostModel.find({ publicId: publicId })

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const createPost = async (title: string, text: string, created: Date, userId: string, publicId: string) => {
    try {
        return await PostModel.create({
            title,
            text,
            created,
            userId,
            publicId,
        })

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const updatePost = async (id: string, title: string, text: string,) => {
    try {
        const post = await PostModel.findById(id)
        if (!post) throw new Error("Post not found");
        post.title = title;
        post.text = text;
        return await post.save();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const deletePost = async (id: string) => {
    try {
        const post = await PostModel.findById(id);
        // const user = await 
        if (!post) throw new Error('Post not found');
        await post.deleteOne();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

export default { getPost, getPostsByUser, getPostsByPublic, createPost, updatePost, deletePost, getCount, getCountByUser }