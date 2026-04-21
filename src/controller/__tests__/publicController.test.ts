import publicController from "../publicController";
import publicService from "../../infratructure/db/dbServices/publicService";

jest.mock("../../infratructure/db/dbServices/publicService");


// getPublic, getAllPublics, createPublic

describe("publicController", () => {
    const _id: string = "69e3b7d935ef50bef22b63b5";
    const title: string = "Avia";
    const description: string = "All about planes";
    afterEach(() => {
        jest.clearAllMocks()
    })
    // get
    describe("getPublic", () => {
        it("should return public when service resolves", async () => {
            const mockPublic = {
                _id, title, description,
            };
            (publicService.getPublic as jest.Mock).mockResolvedValue(mockPublic)
            const result = await publicController.getPublic(_id);
            expect(publicService.getPublic).toHaveBeenCalledWith(_id)
            expect(result).toEqual(mockPublic)
        })

        it("should throw error when service fais", async () => {
            const error = new Error("DB error");
            (publicService.getPublic as jest.Mock).mockRejectedValue(error)
            await expect(publicController.getPublic(_id)).rejects.toThrow("DB error")
            expect(publicService.getPublic).toHaveBeenCalledWith(_id)
        })
    })
    describe("getAllPublics", () => {
        it("should return all publics when service resolves", async () => {
            const mockPublic = {
                _id, title, description,
            };
            (publicService.getAllPublics as jest.Mock).mockResolvedValue(mockPublic)
            const result = await publicController.getAllPublics();
            expect(publicService.getAllPublics).toHaveBeenCalledWith()
            expect(result).toEqual(mockPublic)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (publicService.getAllPublics as jest.Mock).mockRejectedValue(error)
            await expect(publicController.getAllPublics()).rejects.toThrow("DB error")
            expect(publicService.getAllPublics).toHaveBeenCalledWith()
        })
    })
    describe("createPublic", () => {
        it("should return public when service resolves", async () => {
            const mockPublic = {
                _id, title, description,
            };
            (publicService.createPublic as jest.Mock).mockResolvedValue(mockPublic)
            const result = await publicController.createPublic(title, description);
            expect(publicService.createPublic).toHaveBeenCalledWith(title, description)
            expect(result).toEqual(mockPublic)
        })

        it("should throw error when service fails", async () => {
            const error = new Error("DB error");
            (publicService.createPublic as jest.Mock).mockRejectedValue(error)
            await expect(publicController.createPublic(title, description)).rejects.toThrow("DB error")
            expect(publicService.createPublic).toHaveBeenCalledWith(title, description)
        })
    })
})