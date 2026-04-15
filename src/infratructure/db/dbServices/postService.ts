import { Post } from "../models/postModel"

const getPost = async (postId: 'UUID') => {
    return await Post.find({ postId })
}

const createPost = async (text: string, userId: 'UUID', publicId: 'UUID') => {
    return await Post.create({
        text,
        userId,
        publicId
    })
}

const updatePost = async (id: 'UUID', text: string) => {
    const post = await Post.findById(id)
    if (!post) throw new Error("Post not found");
    post.text = text;
    return await post.save();
}

const deletePost = async (id: 'UUID') => {
    const post = await Post.findById(id);
    // const user = await 
    if (!post) throw new Error('Post not found');
    await post.deleteOne();
}

export { getPost, createPost, updatePost, deletePost }