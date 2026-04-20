import { Request, Response, NextFunction, Router } from "express"
import { compare } from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticateToken, getAccessToken, getRefreshToken } from "../tokenMiddlware";
import userController from "../../controller/userController";

const router = Router();

let refreshTokenDb: string[] = []

router.post("/login", async (request: any, response: Response, next: NextFunction) => {
    try {
        const user: any = await userController.getUserByLogin(request.body.login);
        console.log(user);
        console.log(request.body);
        if (!user) { throw new Error("User not found.") }
        console.log(user);
        const validPassword = await compare(request.body.password, user.password);
        if (!validPassword) {
            throw new Error("Invalid password.")
        }
        const token = getAccessToken(user._id, user.login, user.isAdmin);
        const refreshToken = getRefreshToken(user._id, user.login, user.isAdmin);
        refreshTokenDb.push(refreshToken);
        console.log(refreshTokenDb);
        return response.status(200).json({
            refreshToken, token
        })
    } catch (error) {
        console.log(`Login error:${error}`);
        return response.status(400).json({ message: (error as Error).message });
    }
})

router.post("/checkaccess", authenticateToken, async (request: any, response: Response) => {
    try {
        // console.log(request);
        const user: any = request.user;
        console.log("Post /checkaccess: ", request.body, user);
        return response.status(200).json({
            message: "Valid user access.",
            user
        })
    } catch (error) {
        console.log(`Access check error:${error}`);
        return response.status(500).json({ message: "Access check error" })
    }
})

router.post("/token", async (request: Request, response: Response, next: NextFunction) => {
    try {
        const refreshToken = request.body.refreshToken;
        if (!refreshToken) {
            return response.status(401)
        }
        if (!refreshTokenDb.includes(refreshToken)) {
            return response.status(403)
        }
        await jwt.verify(refreshToken, "123Qwerty", (err: any, user: any) => {
            if (err) {
                return response.status(403)
            }
            const newToken = getAccessToken(user._id, user.login, user.isAdmin);
            return response.status(200).json({ token: newToken })
        })
    } catch (error) {
        console.log(`Token request error:${error}`);
        return response.status(500).json({ message: "Token request error" })
    }
})

router.post("/logout", authenticateToken, (request: Request, response: Response, next: NextFunction) => {
    refreshTokenDb = refreshTokenDb.filter((token: any) => { token !== request.body.token })
    return response.status(204)
})

export = router