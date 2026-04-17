import likeService from "../infratructure/db/dbServices/likeService"

const getLike = async (postId: string, userId: string) => {
    return await likeService.getLike(postId, userId);
}

const toggleLike = async (postId: string, userId: string) => {
    return await likeService.getLike(postId, userId);
}

export default { getLike, toggleLike }