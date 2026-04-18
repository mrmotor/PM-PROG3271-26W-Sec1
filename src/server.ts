const express = require("express");
const server = express();
// const logger = require("./middleware/logger");

server.use(express.json());

server.use("/auth", require("./authentication/routes/authRoute"));
server.use("/public", require("./routes/forum/publicRoute"));
server.use("/user", require("./routes/forum/userRoute"));
server.use("/post", require("./routes/forum/postRoute"));
server.use("/like", require("./routes/forum/likeRoute"));

export { server };