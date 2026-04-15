import { Like } from '../models/likeModel';

const getLike = async (userId: 'UUID', postId: 'UUID') => {
    const existing = await Like.findOne({ userId, postId });
    if (existing) {
        return true;
    }
    return false;
}

const toggleLike = async (userId: 'UUID', postId: 'UUID') => {
    const existing = await Like.findOne({ userId, postId });
    if (existing) {
        await existing.deleteOne();
        return { liked: false };
    }
    await Like.create({ userId, postId });
    return { liked: true };
};
