const express = require("express");
const server = express();
// const logger = require("./middleware/logger");

server.use(express.json());

// // app.use((req, res, next) => {
// //   logger.http(`${req.method} ${req.url}`);
// //   next();
// // });
// server.use(require("./middleware/rateLimit"));

server.use("/public", require("./routes/forum/publicRoute"));
// server.use("/api/comment", require("./routes/comment.routes"));
// server.use("/api/auth", require("./routes/auth.routes"));
// server.use("/api/upload", require("./routes/upload.routes"));
// server.use("/api/admin", require("./routes/admin.routes"));
// // app.use('/api/likes', require('./api/likeRoutes'));
// // app.use('/api/comments', require('./api/commentRoutes'));

export { server };