import postService from "../infratructure/db/dbServices/postService"
import userService from "../infratructure/db/dbServices/userService";

const getPost = async (postId: string) => {
    try {
        return await postService.getPost(postId);
    } catch (error) {
        console.log(error);
        throw error;
    }
}
const getPostsByUser = async (userId: string) => {
    try {
        return await postService.getPostsByUser(userId);
    } catch (error) {
        console.log(error);
        throw error;
    }
}
const getPostsByPublic = async (publicId: string) => {
    try {
        return await postService.getPostsByPublic(publicId);
    } catch (error) {
        console.log(error);
        throw error;
    }
}
const createPost = async (
    title: string,
    text: string,
    userId: string,
    publicId: string,
) => {
    try {
        let user = await userService.getUser(userId);
        const created = new Date();
        const last = user.lastPostAt ?? new Date(0);
        const timeDelta = created.getTime() - last.getTime();
        // if (timeDelta < 60000) throw new Error("Too many posts, please wait for a minute")
        if (title.length < 5 || title.length > 128) throw new Error("Title is too short or too long");
        if (text.length > 5000) throw new Error("Text is too long");
        user.lastPostAt = created;
        await user.save()
        return await postService.createPost(
            title,
            text,
            created,
            userId,
            publicId,
        );
    } catch (error) {
        console.log(error);
        throw error;
    }
}
const updatePost = async (
    postId: string,
    title: string,
    text: string,
    userId: string,
    isAdmin: boolean
) => {
    try {
        let post = await postService.getPost(postId);
        if (!(post.userId === userId || isAdmin)) throw new Error("Only admins can update posts of other users.")
        const timeDelta = new Date().getTime() - new Date(post.created).getTime() || 0;
        if (timeDelta > 900000) throw new Error("You can't modify posts older 15 minutes")
        if (title.length < 5 || title.length > 128) throw new Error("Title is too short or too long");
        if (text.length > 5000) throw new Error("Text is too long");
        return await postService.updatePost(
            postId,
            title,
            text,);
    } catch (error) {
        console.log(error);
        throw error;
    }
}
const deletePost = async (postId: string, userId: string, isAdmin: boolean) => {
    try {
        const post = await postService.getPost(postId);
        if (!(post.userId === userId || isAdmin)) throw new Error("Only admins can delete posts of other users.")
        return await postService.deletePost(postId);
    } catch (error) {
        console.log(error);
        throw error;
    }
}



export default { getPost, getPostsByUser, getPostsByPublic, createPost, updatePost, deletePost }
