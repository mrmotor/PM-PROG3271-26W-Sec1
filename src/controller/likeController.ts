import likeService from "../infratructure/db/dbServices/likeService"

const getLike = async (postId: string, userId: string) => {
    try {
        return await likeService.getLike(postId, userId);

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const toggleLike = async (postId: string, userId: string) => {
    try {
        return await likeService.toggleLike(postId, userId);

    } catch (error) {
        console.log(error);
        throw error;
    }
}

export default { getLike, toggleLike }