import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken } from "../../authentication/tokenMiddlware"
import "../../infratructure/dbServices/publicService"
import { getUser, getAllUsers, createUser, deleteUser, updateUser } from "../../infratructure/dbServices/userService"
import { hash } from "bcrypt"
const router = Router()

const saltRounds: number = 10;

router.get("/all", authenticateToken, async (request: Request, response: Response) => {
    try {
        const isAdminRequest = request.user.isAdmin;
        if (!isAdminRequest) {
            return response.status(403).json({ message: "Access denied, you must be an admin" });
        }
        const result = await getAllUsers();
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
        const result = await getUser(_id);
        if (!result) { response.sendStatus(404) }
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
        const isAdminRequest = request.user.isAdmin;
        if (!isAdminRequest) {
            return response.status(403).json({ message: "Access denied, you must be an admin" });
        }
        const login = request.body.login;
        let password = request.body.password;
        const isAdmin = request.body.isAdmin;
        if (!login || !password || !isAdmin)
            return response.status(415).json({ message: "Bad request format" });
        password = hash(password, saltRounds);
        const result = await createUser(login, password, isAdmin);
        if (!result) {
            return response.status(500).json({ message: "Internal error: can' create user" });
        }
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
        const isAdminRequest = request.user.isAdmin;
        if (!isAdminRequest) {
            return response.status(403).json({ message: "Access denied, you must be an admin" });
        }
        const _id = request.body._id;
        const login = request.body.login;
        let password = request.body.password;
        const isAdmin = request.body.isAdmin;
        if (!login || !password || !isAdmin)
            return response.status(415).json({ message: "Bad request format" });
        password = hash(password, saltRounds);
        const result = await updateUser(_id, login, password, isAdmin);
        if (!result) {
            return response.status(500).json({ message: "Internal error: can' update user" });
        }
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
        const isAdmin = request.user.isAdmin;
        if (!isAdmin) {
            return response.status(403).json({ message: "Access denied, you must be an admin" });
        }
        const _id = request.body._id;
        await deleteUser(_id);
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