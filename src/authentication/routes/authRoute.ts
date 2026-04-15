import { Request, Response, NextFunction, Router } from "express"
import { compare } from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticateToken, getAccessToken, getRefreshToken } from "../tokenMiddlware";
import { getUser, getUserByLogin, getAllUsers, createUser, deleteUser, updateUser } from "../../infratructure/dbServices/userService"


const router = Router();

let refreshTokenDb: string[] = []

router.post("/login", (request: Request, response: Response, next: NextFunction) => {
    try {
        const user: any = getUserByLogin(request.body.password);
        if (!user) { throw new Error("User not found.") }
        const validPassword = compare(request.body.password, user.password);
        if (!validPassword) {
            throw new Error("Invalid password.")
        }
        const token = getAccessToken(user._id, user.login, user.isAdmin);
        const refreshToken = getRefreshToken(user._id, user.login, user.isAdmin);
        refreshTokenDb.push(refreshToken);
        response.json({
            refreshToken, token
        })
        console.log(refreshTokenDb);
    } catch (error) {
        response.status(500).json({ message: "Login error" })
        console.log(`Login error:${error}`);
    }
})

router.post("/checkaccess", authenticateToken, async (request: Request, response: Response) => {
    try {
        const user: any = request.body.user;
        console.log("Post /checkaccess: ", request.body, user);
        response.status(200).json({
            message: "Valid user access.",
            user
        })
    } catch (error) {
        response.status(500).json({ message: "Access check error" })
        console.log(`Access check error:${error}`);
    }
})

router.post("/token", (request: Request, response: Response, next: NextFunction) => {
    try {
        const refreshToken = request.body.refreshToken;
        if (!refreshToken) {
            return response.status(401)
        }
        if (!refreshTokenDb.includes(refreshToken)) {
            return response.status(403)
        }
        jwt.verify(refreshToken, "123Qwerty", (err: any, user: any) => {
            if (err) {
                return response.status(403)
            }
            const newToken = getAccessToken(user._id, user.login, user.isAdmin);
            response.status(200).json({ token: newToken })
        })
    } catch (error) {
        response.status(500).json({ message: "Token request error" })
        console.log(`Token request error:${error}`);
    }
})

router.post("/logout", authenticateToken, (request: Request, response: Response, next: NextFunction) => {
    refreshTokenDb = refreshTokenDb.filter((token: any) => { token !== request.body.token })
    response.status(204)
})

export = router