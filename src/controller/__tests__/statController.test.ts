// getUserStats, getGlobalStats

import commentService from "../../infratructure/db/dbServices/commentService";
import likeService from "../../infratructure/db/dbServices/likeService";
import postService from "../../infratructure/db/dbServices/postService";
import publicService from "../../infratructure/db/dbServices/publicService";
import likeController from "../likeController";
import statController from "../statController";

jest.mock("../../infratructure/db/dbServices/commentService")
jest.mock("../../infratructure/db/dbServices/likeService")
jest.mock("../../infratructure/db/dbServices/postService")
jest.mock("../../infratructure/db/dbServices/publicService")
jest.mock("../../infratructure/db/dbServices/userService")

describe("statController", () => {
    const _id: string = "69e3ae4f949bb89655bdf58a";
    const comments: Number = 0;
    const likes: Number = 0;
    const posts: Number = 5;
    const publics: Number = 6;

    afterEach(() => {
        jest.clearAllMocks()
    })
    // getUserStats
    describe("getUserStats", () => { })
    it("should return statistics when service resolves", async () => {
        const mockStats = {
            comments, likes, posts
        };
        (commentService.getCountByUser as jest.Mock).mockResolvedValue(comments);
        (likeService.getCountByUser as jest.Mock).mockResolvedValue(likes);
        (postService.getCountByUser as jest.Mock).mockResolvedValue(posts);
        const result = await statController.getUserStats(_id);
        expect(result).toEqual(mockStats)
    })

    it("should throw error when service fails", async () => {
        const error = new Error("DB error");
        (commentService.getCountByUser as jest.Mock).mockRejectedValue(error);
        (likeService.getCountByUser as jest.Mock).mockRejectedValue(error);
        (postService.getCountByUser as jest.Mock).mockRejectedValue(error);
        await expect(statController.getUserStats(_id)).rejects.toThrow("DB error")
        // expect(postService.getPost).toHaveBeenCalledWith(_id)
    })

    // getGlobalStats
    describe("getGlobalStats", () => { })
    it("should return statistics when service resolves", async () => {
        const mockStats = {
            comments, likes, posts, publics
        };
        (commentService.getCount as jest.Mock).mockResolvedValue(comments);
        (likeService.getCount as jest.Mock).mockResolvedValue(likes);
        (postService.getCount as jest.Mock).mockResolvedValue(posts);
        (publicService.getCount as jest.Mock).mockResolvedValue(publics);
        const result = await statController.getGlobalStats();
        expect(result).toEqual(mockStats)
    })

    it("should throw error when service fails", async () => {
        const error = new Error("DB error");
        (commentService.getCount as jest.Mock).mockRejectedValue(error);
        (likeService.getCount as jest.Mock).mockRejectedValue(error);
        (postService.getCount as jest.Mock).mockRejectedValue(error);
        (publicService.getCount as jest.Mock).mockRejectedValue(error);
        await expect(statController.getGlobalStats()).rejects.toThrow("DB error")
        // expect(postService.getPost).toHaveBeenCalledWith(_id)
    })

});
