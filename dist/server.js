import app from "./app.js";
import { env } from './config/env.js';
import { connectdb } from "./mongodb.js";
const PORT = env.PORT;
const startServer = async () => {
    await connectdb();
    app.listen(Number(PORT), () => {
        console.log(`server is running on the port ${PORT} `);
    });
};
startServer();
