import commentController from "../../controller/commentController";
import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken } from "../../authentication/tokenMiddlware"

// getComment, getPostComments, createComment, updateComment

const router: Router = Router()

router.get("/", authenticateToken, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const commentId: string = request.body._id;
        if (!commentId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result: any = await commentController.getComment(commentId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.get("/byPost", authenticateToken, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const postId: string = request.body.postId;
        if (!postId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result: any = await commentController.getPostComments(postId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.post("/", authenticateToken, async (request: any, response: Response, next: NextFunction) => {
    try {
        const text: string = request.body.text;
        const postId: string = request.body.postId;
        const userId: string = request.user._id;
        if (!postId || !text || !postId)
            return response.status(415).json({ message: "Bad request format" });
        const result: any = await commentController.createComment(postId, text, userId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.put("/", authenticateToken, async (request: any, response: Response, next: NextFunction) => {
    try {
        const text: string = request.body.text;
        const commentId: string = request.body._id;
        const userId: string = request.user._id;
        if (!commentId || !text || !commentId)
            return response.status(415).json({ message: "Bad request format" });
        const result = await commentController.updateComment(commentId, text, userId);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

export = router;