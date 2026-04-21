import commentController from "../commentController";
import commentService from "../../infratructure/db/dbServices/commentService";
import userService from "../../infratructure/db/dbServices/userService";
// getComment, getPostComments, createComment, updateComment, getCount, getCountByUser
jest.mock("../../infratructure/db/dbServices/commentService");
jest.mock("../../infratructure/db/dbServices/userService");

describe("commentController", () => {
    const commentId: string = "69e3ae4f949bb89655bdf58a";
    const text: string = "Just some text";
    const postId: string = "69e3ae4f949bb89655bdf58a";
    const userId: string = "69e3ae4f949bb89655bdf58a";
    afterEach(() => {
        jest.clearAllMocks()
    })
    // get
    describe("getComment", () => {
        it("should return comment when service resolves", async () => {
            const mockComment = { commentId, text, postId, userId };
            (commentService.getComment as jest.Mock).mockResolvedValue(mockComment)
            const result = await commentController.getComment(commentId);
            expect(commentService.getComment).toHaveBeenCalledWith(commentId)
            expect(result).toEqual(mockComment)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (commentService.getComment as jest.Mock).mockRejectedValue(error)
            await expect(commentController.getComment(commentId)).rejects.toThrow("DB error")
            expect(commentService.getComment).toHaveBeenCalledWith(commentId)
        })
    })
    // post
    describe("getPostComment", () => {
        it("should return comment when service resolves", async () => {
            const mockComment = { commentId, text, postId, userId };
            (commentService.getPostComments as jest.Mock).mockResolvedValue(mockComment)
            const result = await commentController.getPostComments(commentId);
            expect(commentService.getPostComments).toHaveBeenCalledWith(commentId)
            expect(result).toEqual(mockComment)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (commentService.getPostComments as jest.Mock).mockRejectedValue(error)
            await expect(commentController.getPostComments(commentId)).rejects.toThrow("DB error")
            expect(commentService.getPostComments).toHaveBeenCalledWith(commentId)
        })
    })
    // create

    describe("createComment", () => {
        it("should return comment when service resolves", async () => {
            const mockComment = { commentId, text, postId, userId };
            const mockUser = {
                lastCommentAt: new Date(),
                save: jest.fn().mockResolvedValue(true),
            };
            (userService.getUser as jest.Mock).mockResolvedValue(mockUser);
            (commentService.createComment as jest.Mock).mockResolvedValue(mockComment);
            const result = await commentController.createComment(postId, text, userId);
            expect(userService.getUser).toHaveBeenCalledWith(userId);
            expect(mockUser.save).toHaveBeenCalled();
            expect(commentService.createComment).toHaveBeenCalledWith(postId, text, userId);
            expect(result).toEqual(mockComment);
        });
        it("should throw error when service fails", async () => {
            const error = new Error("DB error");

            const mockUser = {
                lastCommentAt: new Date(),
                save: jest.fn().mockResolvedValue(true),
            };
            (userService.getUser as jest.Mock).mockResolvedValue(mockUser);
            (commentService.createComment as jest.Mock).mockRejectedValue(error);
            await expect(
                commentController.createComment(postId, text, userId)
            ).rejects.toThrow("DB error");
            expect(commentService.createComment).toHaveBeenCalledWith(postId, text, userId);
        });
    })
    // update
    describe("updateComment", () => {
        it("should return comment when service resolves", async () => {
            const mockComment = { commentId, text, postId, userId };
            (commentService.getComment as jest.Mock).mockResolvedValue({
                commentId,
                text,
                postId,
                userId,
            });
            (commentService.updateComment as jest.Mock).mockResolvedValue(mockComment)
            const result = await commentController.updateComment(commentId, text, userId);
            expect(commentService.updateComment).toHaveBeenCalledWith(commentId, text)
            expect(result).toEqual(mockComment)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (commentService.getComment as jest.Mock).mockResolvedValue({
                commentId,
                text,
                postId,
                userId,
            });
            (commentService.updateComment as jest.Mock).mockRejectedValue(error)
            await expect(commentController.updateComment(commentId, text, userId)).rejects.toThrow("DB error")
            expect(commentService.updateComment).toHaveBeenCalledWith(commentId, text)
        })
    })
})