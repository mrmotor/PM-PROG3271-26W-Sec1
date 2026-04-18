import { LikeModel } from '../models/likeModel';

const getLike = async (userId: string, postId: string) => {
    const existing = await LikeModel.findOne({ userId: userId, postId: postId });
    if (existing) {
        return true;
    }
    return false;
}

const toggleLike = async (userId: string, postId: string) => {
    const existing = await LikeModel.findOne({ userId, postId });
    if (existing) {
        await existing.deleteOne();
        return { liked: false };
    }
    await LikeModel.create({ userId, postId });
    return { liked: true };
};

export default { getLike, toggleLike }