import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken, isAdmin } from "../../authentication/tokenMiddlware"
import publicController from "../../controller/publicController"
const router = Router()

router.get("/all", authenticateToken, async (request: Request, response: Response) => {
    try {
        const result = await publicController.getAllPublics();
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't retrive publisc list",
            error: JSON.stringify(error)
        })
    }
})

router.get("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const _id = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await publicController.getPublic(_id);
        if (!result || result === null) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't get public",
            error: JSON.stringify(error)
        })
    }
})

router.post("/", authenticateToken, async (request: Request, response: Response) => {
    try {
        const title = request.body.title;
        const description = request.body.description;
        if (!title || !description)
            return response.status(415).json({ message: "Bad request format" });
        const result = await publicController.createPublic(title, description);
        return response.status(200).json(result);
    } catch (error) {
        console.error("Internal error: ", error)
        return response.status(500).json({
            message: "Can't create public",
            error: JSON.stringify(error)
        })
    }
})
// router.put("/", authenticateToken, async (request: Request, response: Response) => {
//     try {
//         const _id = request.body._id;
//         const title = request.body.title;
//         const description = request.body.description;
//         if (!title || !description)
//             return response.status(415).json({ message: "Bad request format" });
//         const result = await publicController.updatePublic(_id, title, description);
//         if (!result) {
//             return response.status(500).json({ message: "Internal error: can' create public" });
//         }
//         return response.status(200).json(result);
//     } catch (error) {
//         response.status(500).json({
//             message: "Can't get public",
//             error: JSON.stringify(error)
//         })
//         console.error("Internal error: ", error)
//     }
// })
// router.delete("/", async (request: Request, response: Response) => {
//     try {
//         const _id = request.body._id;
//         if (!_id) {
//             return response.status(415).json({ message: "Bad request format" });
//         }
//         await publicController.deletePublic(_id);
//         return response.status(200).json({ _id: _id, message: "Public removed successfully" });
//     } catch (error) {
//         response.status(500).json({
//             message: "Can't get public",
//             error: JSON.stringify(error)
//         })
//         console.error("Internal error: ", error)
//     }
// })

export = router;