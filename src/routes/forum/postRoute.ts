import postController from "../../controller/postController";
import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken, isAdmin } from "../../authentication/tokenMiddlware"

// getPost, getPostsByUser, getPostsByPublic, createPost, updatePost, deletePost
const router: Router = Router()

router.get("/", authenticateToken, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const _id: string = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result: any = await postController.getPost(_id);
        if (!result) return response.status(404).json({ message: "Post not found" })
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.get("/byUser", authenticateToken, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const _id: string = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result: any = await postController.getPostsByUser(_id);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.get("/byPublic", authenticateToken, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const _id: string = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result: any = await postController.getPostsByPublic(_id);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.post("/", authenticateToken, async (request: any, response: Response, next: NextFunction) => {
    try {
        const title: string = request.body.title;
        const text: string = request.body.text;
        const publicId: string = request.body.publicId;
        const userId: string = request.user._id;
        if (!title || !text || !publicId)
            return response.status(415).json({ message: "Bad request format" });
        const result: any = await postController.createPost(title, text, userId, publicId);
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})
router.put("/", authenticateToken, async (request: any, response: Response, next: NextFunction) => {
    try {
        const postId: string = request.body._id;
        const title: string = request.body.title;
        const text: string = request.body.text;
        const publicId: string = request.body.publicId;
        const isAdmin: boolean = request.user.isAdmin;
        const userId: string = request.user._id;
        if (!title || !text || !publicId || !text)
            return response.status(415).json({ message: "Bad request format" });
        const result: any = await postController.updatePost(postId, title, text, userId, isAdmin);
        if (!result) {
            return response.status(500).json({ message: "Internal error: can' create post" });
        }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.delete("/", authenticateToken, async (request: any, response: Response, next: NextFunction) => {
    try {
        const postId: string = request.body._id;
        const userId: string = request.user._id;
        const isAdmin: boolean = request.user.isAdmin;
        if (!postId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        await postController.deletePost(postId, userId, isAdmin);
        return response.status(200).json({ _id: postId, message: "Post removed successfully" });
    } catch (error) {
        console.log(error);
        next(error);
    }
})


export = router;