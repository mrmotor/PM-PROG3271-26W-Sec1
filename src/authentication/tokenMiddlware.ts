import jwt from "jsonwebtoken"

const getAccessToken = (_id: 'UUID', login: string, isAdmin: boolean) => {
    return jwt.sign({ _id: 'UUID', login: login, isAdmin: isAdmin }, "123Qwerty", { expiresIn: "20m" });
}

const getRefreshToken = (_id: 'UUID', login: string, isAdmin: boolean) => {
    return jwt.sign({ _id: 'UUID', login: login, isAdmin: isAdmin }, "123Qwerty", { expiresIn: "6h" })
}

const authenticateToken = (request: any, response: any, next: any) => {
    const authHeader: string | undefined = request.headers["authorization"];
    const token = authHeader?.split(" ")[1];

    if (!token) {
        return response.status(401).json({ message: "No token provided" })
    }

    jwt.verify(token, "123Qwerty", (err: any, user: any) => {
        if (err) {
            response.sendStatus(403);
        }
        request.user = user;
        next();
    })
}

export { getAccessToken, getRefreshToken, authenticateToken }