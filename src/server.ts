const express = require("express");
const server = express();
import errorHandler from "./errorhandler/errorHandler";

server.use(express.json());

server.use("/auth", require("./authentication/routes/authRoute"));
server.use("/public", require("./routes/forum/publicRoute"));
server.use("/user", require("./routes/forum/userRoute"));
server.use("/post", require("./routes/forum/postRoute"));
server.use("/like", require("./routes/forum/likeRoute"));
server.use("/comment", require("./routes/forum/commentRoute"));
server.use("/stats", require("./routes/forum/statsRoute"));

server.use(errorHandler);

export { server };