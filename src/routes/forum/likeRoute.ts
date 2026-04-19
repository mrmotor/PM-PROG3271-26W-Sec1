import likeController from "../../controller/likeController";
import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken } from "../../authentication/tokenMiddlware"


const router = Router()

router.get("/", authenticateToken, async (request: any, response: any, next: any) => {
    try {
        const postId = request.body.postId;
        const userId = request.user._id;
        if (!postId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await likeController.getLike(postId, userId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.post("/", authenticateToken, async (request: any, response: any, next: any) => {
    try {
        const postId = request.body.postId;
        const userId = request.user._id;
        if (!postId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await likeController.toggleLike(postId, userId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

export = router