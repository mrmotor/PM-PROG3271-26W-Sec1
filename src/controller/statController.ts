import commentService from "../infratructure/db/dbServices/commentService";
import likeService from "../infratructure/db/dbServices/likeService";
import postService from "../infratructure/db/dbServices/postService";
import publicService from "../infratructure/db/dbServices/publicService";

const getUserStats = async (userId: string) => {
    try {
        const stats = {
            comments: await commentService.getCountByUser(userId),
            likes: await likeService.getCountByUser(userId),
            posts: await postService.getCountByUser(userId),
        }
        return stats;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getGlobalStats = async () => {
    try {
        const stats = {
            comments: await commentService.getCount(),
            likes: await likeService.getCount(),
            posts: await postService.getCount(),
            publics: await publicService.getCount()
        }
        return stats;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export default { getUserStats, getGlobalStats }