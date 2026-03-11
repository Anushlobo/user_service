import { env } from "./config/env.js";
import mongoose from "mongoose";
import logger from "./config/loger.js";
export const connectdb = async () => {
    try {
        await mongoose.connect(env.DATABASE_URL, {
            dbName: env.DB_NAME,
        });
        logger.info("Database connected successfully");
    }
    catch (error) {
        logger.fatal({ error }, "Error connecting to database");
        process.exit(1);
    }
};
