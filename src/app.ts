import express from 'express';
import helmet from 'helmet';
import { httpLogger } from './config/httplogger.js';
import router from './modules/user/user.routes.js';
import { rateLimit } from 'express-rate-limit'
import path  from 'path';
import cors from "cors";
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
});
import multer from 'multer';


const app=express();

app.use(limiter);

app.use(cors());
//helmet
app.use(helmet());
//logger
app.use(httpLogger);
//body parser
app.use(express.json());
//static content
app.use("/upload",express.static(path.join(process.cwd(),"upload")));

app.use(express.urlencoded({extended:true}));
//routes
app.use("/api/v1/user",router);
//server health check route
app.get("/health",(_,res)=>res.json({status:"OK"}));

export default app;

