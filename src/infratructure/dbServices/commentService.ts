const Comment = require("../domain/comment")
// Comment.

exports.getPostComments = async (postId: 'UUID') => {
    return await Comment.find({ postId })
}

exports.getComment = async (id: 'UUID') => {
    const comment = await Comment.findById(id)
    if (!comment) throw new Error("Comment not found");
    return comment;
}

exports.createComment = async (postId: 'UUID', text: string, userId: 'UUID') => {
    return await Comment.create({
        postId,
        text,
        userId
    })
}

exports.updateComment = async (id: 'UUID', text: string) => {
    const comment = await Comment.findById(id)
    if (!comment) throw new Error("Comment not found");
    comment.text = text;
    return await comment.save();
}

exports.deleteComment = async (id: 'UUID', userId: 'UUID') => {
    const comment = await Comment.findById(id);
    // const user = await 
    if (!comment) throw new Error('Comment not found');
    await comment.deleteOne();
}