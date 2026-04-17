import commentService from "../infratructure/db/dbServices/commentService"
import userService from "../infratructure/db/dbServices/userService";

const getComment = async (commentId: string) => {
    return await commentService.getComment(commentId);
}

const getPostComments = async (postId: string) => {
    return await commentService.getPostComments(postId);
}

const createComment = async (postId: string, text: string, userId: string) => {
    let user = await userService.getUser(userId);
    const created = new Date();
    const timeDelta = created.getTime() - user.lastCommentAt.getTime();
    if (timeDelta < 60000) throw new Error("Too many posts, please wait for a minute")
    if (text.length > 1000) throw new Error("Comment is too long");
    user.lastCommentAt = created;
    await user.save()
    return await commentService.createComment(postId, text, userId);
}

const updateComment = async (commentId: string, text: string, userId: string) => {
    let comment = await commentService.getComment(commentId);
    let user = await userService.getUser(userId);
    if (comment.userId !== userId) throw new Error("Only admins can update comments of other users.")
    const timeDelta = new Date().getTime() - user.lastCommentAt.getTime();
    if (timeDelta > 900000) throw new Error("You can't modify comments older 15 minutes")
    if (text.length > 1000) throw new Error("Comment is too long");
    return await commentService.updateComment(commentId, text);
}


export default { getComment, getPostComments, createComment, updateComment }