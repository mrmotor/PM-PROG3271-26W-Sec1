import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken, isAdmin } from "../../authentication/tokenMiddlware"
import userController from "../../controller/userController";
const router = Router()

const saltRounds: number = 10;

router.get("/all", authenticateToken, isAdmin, async (request: Request, response: Response) => {
    try {
        const result = await userController.getAllUsers();
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't retrive publisc list",
            error: JSON.stringify(error)
        })
    }
})

router.get("/", authenticateToken, isAdmin, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        if (!_id) { return response.sendStatus(415).json({ message: "Bad request format" }) }
        const result = await userController.getUser(_id);
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get user",
            error: JSON.stringify(error)
        })
    }
})
router.post("/", authenticateToken, isAdmin, async (request: Request, response: Response) => {
    try {
        const login = request.body.login;
        const password = request.body.password;
        const isAdmin = request.body.isAdmin;
        console.log(request.body);
        if (!login || !password || typeof isAdmin !== "boolean")
            return response.status(415).json({ message: "Bad request format" });
        const result = await userController.createUser(login, password, isAdmin);
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't create user",
            error: JSON.stringify(error)
        })
    }
})
router.put("/", authenticateToken, isAdmin, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        const login = request.body.login;
        let password = request.body.password;
        if (!login || !password || !_id)
            return response.status(415).json({ message: "Bad request format" });
        const result = await userController.updateUser(_id, login, password);
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't update user",
            error: JSON.stringify(error)
        })
    }
})
router.delete("/", authenticateToken, isAdmin, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        await userController.deleteUser(_id);
        return response.status(200).json({ _id: _id, message: "User removed successfully" });
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't remove user",
            error: JSON.stringify(error)
        })
    }
})

export = router;