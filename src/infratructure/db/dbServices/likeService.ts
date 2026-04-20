import { LikeModel } from '../models/likeModel';

const getCount = async () => {
    try {
        return await LikeModel.estimatedDocumentCount()

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getCountByUser = async (userId: string) => {
    try {
        return await LikeModel.countDocuments({ userId: userId })

    } catch (error) {
        console.log(error);
        throw error;
    }
}


const getLike = async (userId: string, postId: string) => {
    try {
        const existing = await LikeModel.findOne({ userId: userId, postId: postId });
        if (existing) {
            return true;
        }
        return false;

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const toggleLike = async (userId: string, postId: string) => {
    try {
        const existing = await LikeModel.findOne({ userId, postId });
        if (existing) {
            await existing.deleteOne();
            return { liked: false };
        }
        await LikeModel.create({ userId, postId });
        return { liked: true };

    } catch (error) {
        console.log(error);
        throw error;
    }
};

export default { getLike, toggleLike, getCount, getCountByUser }