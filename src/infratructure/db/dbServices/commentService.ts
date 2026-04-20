import { CommentModel } from "../models/commentModel"
// Comment.

const getCount = async () => {
    try {
        return await CommentModel.estimatedDocumentCount()

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getCountByUser = async (userId: string) => {
    try {
        return await CommentModel.countDocuments({ userId: userId })

    } catch (error) {
        console.log(error);
        throw error;
    }
}


const getPostComments = async (postId: string) => {
    try {
        return await CommentModel.find({ postId: postId })

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getComment = async (commentId: string) => {
    try {
        const comment = await CommentModel.findById(commentId)
        if (!comment) throw new Error("Comment not found");
        return comment;

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const createComment = async (postId: string, text: string, userId: string) => {
    try {
        const created = new Date()
        return await CommentModel.create({
            created,
            text,
            userId,
            postId,
        })

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const updateComment = async (id: string, text: string) => {
    try {
        const comment = await CommentModel.findById(id)
        if (!comment) throw new Error("Comment not found");
        comment.text = text;
        return await comment.save();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

// const deleteComment = async (id: string, userId: string) => {
//     const comment = await CommentModel.findById(id);
//     // const user = await 
//     if (!comment) throw new Error('Comment not found');
//     await comment.deleteOne();
// }

export default { getComment, getPostComments, createComment, updateComment, getCount, getCountByUser }