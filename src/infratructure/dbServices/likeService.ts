const Like = require('../domain/like');

exports.getLike = async (userId: 'UUID', postId: 'UUID') => {
    const existing = await Like.findOne({ userId, postId });
    if (existing) {
        return true;
    }
    return false;
}

exports.toggleLike = async (userId: 'UUID', postId: 'UUID') => {
    const existing = await Like.findOne({ userId, postId });
    if (existing) {
        await existing.deleteOne();
        return { liked: false };
    }
    await Like.create({ userId, postId });
    return { liked: true };
};
