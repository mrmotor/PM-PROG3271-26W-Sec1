import jwt from "jsonwebtoken"

const getAccessToken = (_id: string, login: string, isAdmin: boolean) => {
    return jwt.sign({ _id: _id, login: login, isAdmin: isAdmin }, "123Qwerty", { expiresIn: "6h" });
}

const getRefreshToken = (_id: string, login: string, isAdmin: boolean) => {
    return jwt.sign({ _id: _id, login: login, isAdmin: isAdmin }, "123Qwerty", { expiresIn: "6h" })
}

const authenticateToken = (request: any, response: any, next: any) => {
    const authHeader: string | undefined = request.headers["authorization"];
    const token = authHeader?.split(" ")[1];

    if (!token) {
        return response.status(401).json({ message: "No token provided" })
    }

    jwt.verify(token, "123Qwerty", (err: any, user: any) => {
        if (err) {
            return response.sendStatus(403);
        }
        request.user = user;
        next();
    })
}

const isAdmin = (request: any, response: any, next: any) => {
    console.log(request.user);

    if (!request.user?.isAdmin) {
        return response.status(403).json({ message: "Access denied" });
    }

    next();
};



export { getAccessToken, getRefreshToken, authenticateToken, isAdmin }