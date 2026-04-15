import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken } from "../../authentication/tokenMiddlware"
import "../../infratructure/dbServices/publicService"
import { getAllPublics, getPublic, createPublic, deletePublic, updatePublic } from "../../infratructure/dbServices/publicService"
const router = Router()

router.get("/all", authenticateToken, async (request: Request, response: Response) => {
    try {
        const result = await getAllPublics();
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
        const result = await getPublic(_id);
        if (!result) { response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Can't get public",
            error: JSON.stringify(error)
        })
        console.error("Internal error: ", error)
    }
})
router.post("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const isAdmin = request.user.isAdmin;
        if (!isAdmin) {
            return response.status(403).json({ message: "Access denied, you must be an admin" });
        }
        const title = request.body.title;
        const description = request.body.description;
        if (!title || !description)
            return response.status(415).json({ message: "Bad request format" });
        const result = await createPublic(title, description);
        if (!result) {
            return response.status(500).json({ message: "Internal error: can' create public" });
        }
        return response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Can't create public",
            error: JSON.stringify(error)
        })
        console.error("Internal error: ", error)
    }
})
router.put("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const isAdmin = request.user.isAdmin;
        if (!isAdmin) {
            return response.status(403).json({ message: "Access denied, you must be an admin" });
        }
        const _id = request.body._id;
        const title = request.body.title;
        const description = request.body.description;
        if (!title || !description)
            return response.status(415).json({ message: "Bad request format" });
        const result = await updatePublic(_id, title, description);
        if (!result) {
            return response.status(500).json({ message: "Internal error: can' create public" });
        }
        return response.status(200).json(result);
    } catch (error) {
        response.status(500).json({
            message: "Can't get public",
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
        await deletePublic(_id);
        return response.status(200).json({ _id: _id, message: "Public removed successfully" });
    } catch (error) {
        response.status(500).json({
            message: "Can't get public",
            error: JSON.stringify(error)
        })
        console.error("Internal error: ", error)
    }
})

export = router;