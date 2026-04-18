import postController from "../../controller/postController";
import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken, isAdmin } from "../../authentication/tokenMiddlware"

// getPost, getPostsByUser, getPostsByPublic, createPost, updatePost, deletePost
const router = Router()

router.get("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await postController.getPost(_id);
        if (!result) return response.status(404).json({ message: "Post not found" })
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't retrive post",
            error: JSON.stringify(error)
        })
    }
})

router.get("/byUser", authenticateToken, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await postController.getPostsByUser(_id);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get post",
            error: JSON.stringify(error)
        })
    }
})

router.get("/byPublic", authenticateToken, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await postController.getPostsByPublic(_id);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get post",
            error: JSON.stringify(error)
        })
    }
})

router.post("/", authenticateToken, async (request: any, response: any) => {
    try {
        const title = request.body.title;
        const text = request.body.text;
        const publicId = request.body.publicId;
        const userId = request.user._id;
        if (!title || !text || !publicId)
            return response.status(415).json({ message: "Bad request format" });
        const result = await postController.createPost(title, text, userId, publicId);
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't create post",
            error: JSON.stringify(error)
        })
    }
})
router.put("/", authenticateToken, async (request: any, response: any) => {
    try {
        const postId = request.body._id;
        const title = request.body.title;
        const text = request.body.text;
        const publicId = request.body.publicId;
        const isAdmin = request.user.isAdmin;
        const userId = request.user._id;
        if (!title || !text || !publicId || !text)
            return response.status(415).json({ message: "Bad request format" });
        const result = await postController.updatePost(postId, title, text, userId, isAdmin);
        if (!result) {
            return response.status(500).json({ message: "Internal error: can' create post" });
        }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't update post",
            error: JSON.stringify(error)
        })
    }
})

router.delete("/", authenticateToken, async (request: any, response: any) => {
    try {
        const postId = request.body._id;
        const userId = request.user._id;
        const isAdmin = request.user.isAdmin;
        if (!postId) {
            return response.status(415).json({ message: "Bad request format" });
        }
        await postController.deletePost(postId, userId, isAdmin);
        return response.status(200).json({ _id: postId, message: "Post removed successfully" });
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't delete post",
            error: JSON.stringify(error)
        })
    }
})


export = router;