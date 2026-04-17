import { PostModel } from "../models/postModel"

const getPost = async (postId: string) => {
    return await PostModel.findOne({ postId })
}

const getPostsByUser = async (userId: string) => {
    return await PostModel.find({ userId: userId })
}

const getPostsByPublic = async (publicId: string) => {
    return await PostModel.find({ publicId: publicId })
}

const createPost = async (title: string, text: string, created: Date, userId: string, publicId: string) => {
    return await PostModel.create({
        title,
        text,
        created,
        userId,
        publicId,
    })
}

const updatePost = async (id: string, title: string, text: string,) => {
    const post = await PostModel.findById(id)
    if (!post) throw new Error("Post not found");
    post.title = title;
    post.text = text;
    return await post.save();
}

const deletePost = async (id: string) => {
    const post = await PostModel.findById(id);
    // const user = await 
    if (!post) throw new Error('Post not found');
    await post.deleteOne();
}

export default { getPost, getPostsByUser, getPostsByPublic, createPost, updatePost, deletePost }