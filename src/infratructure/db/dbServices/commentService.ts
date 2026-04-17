import { CommentModel } from "../models/commentModel"
// Comment.

const getPostComments = async (postId: string) => {
    return await CommentModel.find({ postId: postId })
}

const getComment = async (commentId: string) => {
    const comment = await CommentModel.findById(commentId)
    if (!comment) throw new Error("Comment not found");
    return comment;
}

const createComment = async (postId: string, text: string, userId: string) => {
    const created = new Date()
    return await CommentModel.create({
        created,
        text,
        userId,
        postId,
    })
}

const updateComment = async (id: string, text: string) => {
    const comment = await CommentModel.findById(id)
    if (!comment) throw new Error("Comment not found");
    comment.text = text;
    return await comment.save();
}

// const deleteComment = async (id: string, userId: string) => {
//     const comment = await CommentModel.findById(id);
//     // const user = await 
//     if (!comment) throw new Error('Comment not found');
//     await comment.deleteOne();
// }

export default { getComment, getPostComments, createComment, updateComment }