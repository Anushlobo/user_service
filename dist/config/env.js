import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();
const envSchema = z.object({
    DATABASE_URL: z.string(),
    DB_NAME: z.string(),
    PORT: z.number().default(3001),
    JWT_SECRET: z.string(),
});
export const env = envSchema.parse(process.env);
