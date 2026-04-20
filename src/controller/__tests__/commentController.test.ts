import likeController from "../likeController";
import likeService from "../../infratructure/db/dbServices/likeService";

jest.mock("../../infratructure/db/dbServices/likeService");

describe("likeController", () => {
    const postId = "abc1234";
    const userId = "def5678";

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("getLike", () => {
        it("should return like when service resolves", async () => {
            const mockLike = { postId, userId, liked: true };

            (likeService.getLike as jest.Mock).mockResolvedValue(mockLike);

            const result = await likeController.getLike(postId, userId);

            expect(likeService.getLike).toHaveBeenCalledWith(postId, userId);
            expect(result).toEqual(mockLike);
        });

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");

            (likeService.getLike as jest.Mock).mockRejectedValue(error);

            await expect(
                likeController.getLike(postId, userId)
            ).rejects.toThrow("DB error");

            expect(likeService.getLike).toHaveBeenCalledWith(postId, userId);
        });
    });


    describe("toggleLike", () => {
        it("should return toggled like", async () => {
            const mockResult = { liked: false };

            (likeService.toggleLike as jest.Mock).mockResolvedValue(mockResult);

            const result = await likeController.toggleLike(postId, userId);

            expect(likeService.toggleLike).toHaveBeenCalledWith(postId, userId);
            expect(result).toEqual(mockResult);
        });

        it("should throw error when service fails", async () => {
            const error = new Error("Toggle failed");

            (likeService.toggleLike as jest.Mock).mockRejectedValue(error);

            await expect(
                likeController.toggleLike(postId, userId)
            ).rejects.toThrow("Toggle failed");

            expect(likeService.toggleLike).toHaveBeenCalledWith(postId, userId);
        });
    });
});