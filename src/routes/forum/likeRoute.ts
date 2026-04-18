import likeController from "../../controller/likeController";
import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken } from "../../authentication/tokenMiddlware"


const router = Router()

router.get("/", authenticateToken, async (request: any, response: any) => {
    try {
        const postId = request.body._id;
        const userId = request.user._id;
        if (!postId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await likeController.getLike(postId, userId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get like",
            error: JSON.stringify(error)
        })
    }
})

router.post("/", authenticateToken, async (request: any, response: any) => {
    try {
        const postId = request.body._id;
        const userId = request.user._id;
        if (!postId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await likeController.toggleLike(postId, userId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't toggle like",
            error: JSON.stringify(error)
        })
    }
})