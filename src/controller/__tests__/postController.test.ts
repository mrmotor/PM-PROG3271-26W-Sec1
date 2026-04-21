import postController from "../postController";
import postService from "../../infratructure/db/dbServices/postService";
import userService from "../../infratructure/db/dbServices/userService";
// getPost, getPostsByUser, getPostsByPublic, createPost, updatePost, deletePost

jest.mock("../../infratructure/db/dbServices/postService");
jest.mock("../../infratructure/db/dbServices/userService");

describe("postController", () => {
    // const _id: string = "69e3ae4f949bb89655bdf58a";
    // const text: string = "Just some text";
    // const postId: string = "69e3ae4f949bb89655bdf58a";
    // const userId: string = "69e3ae4f949bb89655bdf58a";

    const _id: string = "69e3ae4f949bb89655bdf593";
    const title: string = "I love Movies";
    const text: string = "Movies is my life";
    const created: Date = new Date();
    const userId: string = "69e3ae4f949bb89655bdf58a";
    const publicId: string = "69e3ae4f949bb89655bdf592";
    afterEach(() => {
        jest.clearAllMocks()
    })
    // get
    describe("getPost", () => {
        it("should return post when service resolves", async () => {
            const mockPost = {
                _id, title, text, created, userId, publicId
            };
            (postService.getPost as jest.Mock).mockResolvedValue(mockPost)
            const result = await postController.getPost(_id);
            expect(postService.getPost).toHaveBeenCalledWith(_id)
            expect(result).toEqual(mockPost)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (postService.getPost as jest.Mock).mockRejectedValue(error)
            await expect(postController.getPost(_id)).rejects.toThrow("DB error")
            expect(postService.getPost).toHaveBeenCalledWith(_id)
        })
    })
    // post
    describe("getPostByUser", () => {
        it("should return post when service resolves", async () => {
            const mockPost = {
                _id, title, text, created, userId, publicId
            };
            (postService.getPostsByUser as jest.Mock).mockResolvedValue(mockPost)
            const result = await postController.getPostsByUser(userId);
            expect(postService.getPostsByUser).toHaveBeenCalledWith(userId)
            expect(result).toEqual(mockPost)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (postService.getPostsByUser as jest.Mock).mockRejectedValue(error)
            await expect(postController.getPostsByUser(userId)).rejects.toThrow("DB error")
            expect(postService.getPostsByUser).toHaveBeenCalledWith(userId)
        })
    })
    // byuser
    describe("getPostByUser", () => {
        it("should return post when service resolves", async () => {
            const mockPost = {
                _id, title, text, created, userId, publicId
            };
            (postService.getPostsByUser as jest.Mock).mockResolvedValue(mockPost)
            const result = await postController.getPostsByUser(userId);
            expect(postService.getPostsByUser).toHaveBeenCalledWith(userId)
            expect(result).toEqual(mockPost)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (postService.getPostsByUser as jest.Mock).mockRejectedValue(error)
            await expect(postController.getPostsByUser(userId)).rejects.toThrow("DB error")
            expect(postService.getPostsByUser).toHaveBeenCalledWith(userId)
        })
    })
    // create

    describe("createPost", () => {
        it("should return post when service resolves", async () => {
            const mockPost = {
                _id, title, text, created, userId, publicId
            };
            const mockUser = {
                lastPostAt: created,
                save: jest.fn().mockResolvedValue(true),
            };
            (userService.getUser as jest.Mock).mockResolvedValue(mockUser);
            (postService.createPost as jest.Mock).mockResolvedValue(mockPost);
            const result = await postController.createPost(title, text, userId, publicId);
            expect(userService.getUser).toHaveBeenCalledWith(userId);
            expect(mockUser.save).toHaveBeenCalled();
            expect(postService.createPost).toHaveBeenCalledWith(title, text, expect.any(Date), userId, publicId);
            expect(result).toEqual(mockPost);
        });
        it("should throw error when service fails", async () => {
            const error = new Error("DB error");

            const mockUser = {
                lastPostAt: created,
                save: jest.fn().mockResolvedValue(true),
            };
            (userService.getUser as jest.Mock).mockResolvedValue(mockUser);
            (postService.createPost as jest.Mock).mockRejectedValue(error);
            await expect(
                postController.createPost(title, text, userId, publicId)
            ).rejects.toThrow("DB error");
            expect(postService.createPost).toHaveBeenCalledWith(title, text, expect.any(Date), userId, publicId);
        });
    })
    // update
    describe("updatePost", () => {
        it("should return post when service resolves", async () => {
            const mockPost = {
                _id, title, text, created, userId, publicId
            };
            (postService.getPost as jest.Mock).mockResolvedValue({
                _id, title, text, created, userId, publicId
            });
            (postService.updatePost as jest.Mock).mockResolvedValue(mockPost)
            const result = await postController.updatePost(_id, title, text, userId, false);
            expect(postService.updatePost).toHaveBeenCalledWith(_id, title, text)
            expect(result).toEqual(mockPost)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (postService.getPost as jest.Mock).mockResolvedValue({
                _id, title, text, created, userId, publicId
            });
            (postService.updatePost as jest.Mock).mockRejectedValue(error)
            await expect(postController.updatePost(_id, title, text, userId, false)).rejects.toThrow("DB error")
            expect(postService.updatePost).toHaveBeenCalledWith(_id, title, text)
        })
    })
    // delete
    describe("deletePost", () => {
        it("should return post when service resolves", async () => {
            const mockPost = {
                _id, title, text, created, userId, publicId
            };
            (postService.deletePost as jest.Mock).mockResolvedValue(mockPost)
            const result = await postController.deletePost(_id, userId, true);
            expect(postService.deletePost).toHaveBeenCalledWith(_id)
            expect(result).toEqual(mockPost)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (postService.deletePost as jest.Mock).mockRejectedValue(error)
            await expect(postController.deletePost(_id, userId, true)).rejects.toThrow("DB error")
            expect(postService.deletePost).toHaveBeenCalledWith(_id)
        })
    })
})