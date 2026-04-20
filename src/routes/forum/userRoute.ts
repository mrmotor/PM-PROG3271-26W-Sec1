import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken, isAdmin } from "../../authentication/tokenMiddlware"
import userController from "../../controller/userController";
import { nextTick } from "node:process";
const router = Router()

const saltRounds: number = 10;

router.get("/all", authenticateToken, isAdmin, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const result: any = await userController.getAllUsers();
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.get("/", authenticateToken, isAdmin, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const _id: string = request.body._id;
        if (!_id) { return response.sendStatus(415).json({ message: "Bad request format" }) }
        const result = await userController.getUser(_id);
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})
router.post("/", authenticateToken, isAdmin, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const login: string = request.body.login;
        const password: string = request.body.password;
        const isAdmin: string = request.body.isAdmin;
        console.log(request.body);
        if (!login || !password || typeof isAdmin !== "boolean")
            return response.status(415).json({ message: "Bad request format" });
        const result = await userController.createUser(login, password, isAdmin);
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})
router.put("/", authenticateToken, isAdmin, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const _id: string = request.body._id;
        const login: string = request.body.login;
        let password: string = request.body.password;
        if (!login || !password || !_id)
            return response.status(415).json({ message: "Bad request format" });
        const result = await userController.updateUser(_id, login, password);
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})
router.delete("/", authenticateToken, isAdmin, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const _id: string = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        await userController.deleteUser(_id);
        return response.status(200).json({ _id: _id, message: "User removed successfully" });
    } catch (error) {
        console.log(error);
        next(error);
    }
})

export = router;