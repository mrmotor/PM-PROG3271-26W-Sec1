const errorHandler = (error: any, request: any, response: any, next: any) => {
    console.error(error);
    console.log(error);
    const status = error.status || 500;
    response.status(status).json({
        message: error.message || "Internal server error",
    });
};

export default errorHandler;