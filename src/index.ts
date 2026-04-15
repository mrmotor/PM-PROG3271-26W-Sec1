import { config } from "dotenv";
import { server } from "./server";
import { connectDB } from "./infratructure/db/db";
import { createDatabase } from "./infratructure/db/createDb";

config();

const start = async () => {
    console.log(process.env);
    await connectDB();

    // Seed only if needed
    await createDatabase();

    server.listen(5000, () => console.log("Server running on port 5000"));
};

start();
