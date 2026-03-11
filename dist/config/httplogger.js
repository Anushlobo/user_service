import { pinoHttp } from "pino-http";
import logger from "./loger.js";
export const httpLogger = pinoHttp({
    logger,
});
