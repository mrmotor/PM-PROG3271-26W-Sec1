import commentController from "../../controller/commentController";
import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken } from "../../authentication/tokenMiddlware"

// getComment, getPostComments, createComment, updateComment

const router = Router()

router.get("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const commentId = request.body._id;
        if (!commentId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await commentController.getComment(commentId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get comment",
            error: JSON.stringify(error)
        })
    }
})

router.get("/byPost", authenticateToken, async (request: Request, response: Response) => {
    try {
        const postId = request.body._id;
        if (!postId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await commentController.getPostComments(postId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get comment",
            error: JSON.stringify(error)
        })
    }
})

router.post("/", authenticateToken, async (request: any, response: any) => {
    try {
        const text = request.body.text;
        const postId = request.body.postId;
        const userId = request.user._id;
        if (!postId || !text || !postId)
            return response.status(415).json({ message: "Bad request format" });
        const result = await commentController.createComment(postId, text, userId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get comment",
            error: JSON.stringify(error)
        })
    }
})

router.put("/", authenticateToken, async (request: any, response: any) => {
    try {
        const text = request.body.text;
        const postId = request.body.postId;
        const userId = request.user._id;
        if (!postId || !text || !postId)
            return response.status(415).json({ message: "Bad request format" });
        const result = await commentController.updateComment(postId, text, userId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get comment",
            error: JSON.stringify(error)
        })
    }
})
