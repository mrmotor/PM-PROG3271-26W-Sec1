import { Request, Response, NextFunction, Router } from "express"
import { authenticateToken, isAdmin } from "../../authentication/tokenMiddlware"
import statController from "../../controller/statController"
const router = Router()

router.get("/global", authenticateToken, isAdmin, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const result = await statController.getGlobalStats();
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

router.get("/user", authenticateToken, isAdmin, async (request: Request, response: Response, next: NextFunction) => {
    try {
        const _id: string = request.body._id;
        if (!_id) {
            return response.status(415).json({ message: "Bad request format" });
        }
        const result = await statController.getUserStats(_id);
        if (!result) { return response.sendStatus(404) }
        return response.status(200).json(result);
    } catch (error) {
        console.log(error);
        next(error);
    }
})

export = router