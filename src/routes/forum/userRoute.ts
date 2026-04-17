import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken } from "../../authentication/tokenMiddlware"
import userController from "../../controller/userController";
const router = Router()

const saltRounds: number = 10;

router.get("/all", authenticateToken, async (request: Request, response: Response) => {
    try {
        const result = await userController.getAllUsers();
        return response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Can't retrive publisc list",
            error: JSON.stringify(error)
        })
        console.error("Internal error: ", error)
    }
})

router.get("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        if (!_id) { return response.sendStatus(415).json({ message: "Bad request format" }) }
        const result = await userController.getUser(_id);
        return response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Can't get user",
            error: JSON.stringify(error)
        })
        console.error("Internal error: ", error)
    }
})
router.post("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const login = request.body.login;
        let password = request.body.password;
        const isAdmin = request.body.isAdmin;
        if (!login || !password || !isAdmin)
            return response.status(415).json({ message: "Bad request format" });
        const result = await userController.createUser(login, password, isAdmin);
        return response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Can't create user",
            error: JSON.stringify(error)
        })
        console.error("Internal error: ", error)
    }
})
router.put("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        const login = request.body.login;
        let password = request.body.password;
        if (!login || !password || !_id)
            return response.status(415).json({ message: "Bad request format" });
        const result = await userController.updateUser(_id, login, password);
        return response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Can't update user",
            error: JSON.stringify(error)
        })
        console.error("Internal error: ", error)
    }
})
router.delete("/", async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        await userController.deleteUser(_id);
        return response.status(200).json({ _id: _id, message: "User removed successfully" });
    } catch (error) {
        response.status(500).json({
            message: "Can't remove user",
            error: JSON.stringify(error)
        })
        console.error("Internal error: ", error)
    }
})

export = router;