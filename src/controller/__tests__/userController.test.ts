// getUser, getAllUsers, getUserByLogin, createUser, updateUser, deleteUser
import userController from "../userController";
import userService from "../../infratructure/db/dbServices/userService";

jest.mock("../../infratructure/db/dbServices/userService")

describe("userController", () => {

    const _id = "69e3ae4f949bb89655bdf588";
    const login = "admin01@test.com";
    const plainPassword = "123Qwerty";
    const password = "$2b$10$QkBG205fSzMhwcbPI2Yi3.IJ0IUSpGswsjsErUUWsJqVFMe3QG0Um";
    const isAdmin = true;
    const lastPostAt = new Date();
    const lastCommentAt = new Date();
    const message = "User removed successfully";

    afterEach(() => {
        jest.clearAllMocks()
    })
    // getUserByLogin
    describe("getUserByLogin", () => {
        it("should return user when service resolves", async () => {
            const mockUser = {
                _id, login, password, isAdmin, lastPostAt, lastCommentAt,
            };
            (userService.getUserByLogin as jest.Mock).mockResolvedValue(mockUser)
            const result = await userController.getUserByLogin(login);
            expect(userService.getUserByLogin).toHaveBeenCalledWith(login)
            expect(result).toEqual(mockUser)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (userService.getUserByLogin as jest.Mock).mockRejectedValue(error)
            await expect(userController.getUserByLogin(login)).rejects.toThrow("DB error")
            expect(userService.getUserByLogin).toHaveBeenCalledWith(login)
        })

    })
    // getUser
    describe("getUser", () => {
        it("should return user when service resolves", async () => {
            const mockUser = {
                _id, login, password, isAdmin, lastPostAt, lastCommentAt,
            };
            (userService.getUser as jest.Mock).mockResolvedValue(mockUser)
            const result = await userController.getUser(_id);
            expect(userService.getUser).toHaveBeenCalledWith(_id)
            expect(result).toEqual(mockUser)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (userService.getUser as jest.Mock).mockRejectedValue(error)
            await expect(userController.getUser(_id)).rejects.toThrow("DB error")
            expect(userService.getUser).toHaveBeenCalledWith(_id)
        })

    })

    // getAllUsers
    describe("getAllUsers", () => {
        it("should return all users when service resolves", async () => {
            const mockUser = {
                _id, login, password, isAdmin, lastPostAt, lastCommentAt,
            };
            (userService.getAllUsers as jest.Mock).mockResolvedValue(mockUser)
            const result = await userController.getAllUsers();
            expect(userService.getAllUsers).toHaveBeenCalledWith();
            expect(result).toEqual(mockUser);
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (userService.getAllUsers as jest.Mock).mockRejectedValue(error);
            await expect(userController.getAllUsers()).rejects.toThrow("DB error");
            expect(userService.getAllUsers).toHaveBeenCalledWith();
        })

    })
    // create
    describe("createUser", () => {
        it("should return user when service resolves", async () => {
            const mockUser = {
                _id, login, password, isAdmin, lastPostAt, lastCommentAt,
            };
            (userService.getUserByLogin as jest.Mock).mockResolvedValue(null);
            (userService.createUser as jest.Mock).mockResolvedValue(mockUser);
            const result = await userController.createUser(login, password, isAdmin);
            expect(userService.createUser).toHaveBeenCalledWith(login, expect.any(String), isAdmin);
            expect(result).toEqual(mockUser);
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (userService.getUserByLogin as jest.Mock).mockResolvedValue(null);
            (userService.createUser as jest.Mock).mockRejectedValue(error);
            await expect(userController.createUser(login, password, isAdmin)).rejects.toThrow("DB error");
            expect(userService.createUser).toHaveBeenCalledWith(login, expect.any(String), isAdmin);
        })
    })
    // update
    describe("updateUser", () => {
        it("should return user when service resolves", async () => {
            const mockUser = {
                _id, login, password, isAdmin, lastPostAt, lastCommentAt,
            };
            (userService.updateUser as jest.Mock).mockResolvedValue(mockUser)
            const result = await userController.updateUser(_id, login, password, isAdmin, lastPostAt, lastCommentAt);
            expect(userService.updateUser).toHaveBeenCalledWith(_id, login, password, isAdmin, lastPostAt, lastCommentAt);
            expect(result).toEqual(mockUser);
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (userService.updateUser as jest.Mock).mockRejectedValue(error);
            await expect(userController.updateUser(_id, login, password, isAdmin, lastPostAt, lastCommentAt)).rejects.toThrow("DB error");
            expect(userService.updateUser).toHaveBeenCalledWith(_id, login, password, isAdmin, lastPostAt, lastCommentAt);
        })
    })
    // delete
    describe("deleteUser", () => {
        it("should return success messare when service resolves", async () => {
            const mockUser = {
                _id, message
            };
            (userService.deleteUser as jest.Mock).mockResolvedValue(mockUser);
            const result = await userController.deleteUser(_id);
            expect(userService.deleteUser).toHaveBeenCalledWith(_id);
            expect(result).toEqual(mockUser);
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (userService.deleteUser as jest.Mock).mockRejectedValue(error);
            await expect(userController.deleteUser(_id)).rejects.toThrow("DB error");
            expect(userService.deleteUser).toHaveBeenCalledWith(_id);
        })
    })
})