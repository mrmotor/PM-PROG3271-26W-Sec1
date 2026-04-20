import { Request, Response, NextFunction } from "express"
const errorHandler = (error: any, request: Request, response: Response, next: NextFunction) => {
    console.error(error);
    console.log(error);
    const status = error.status || 500;
    response.status(status).json({
        message: error.message || "Internal server error",
    });
};

export default errorHandler;