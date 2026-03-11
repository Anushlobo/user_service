import { Router } from "express";
import { login, register } from "./user.controller.js";
//import { upload } from "../../middlewares/upload.middleware.js";
const router = Router();
router.post("/login", login);
router.post("/register", register);
//router.post("/upload", upload.single("image"), uploadProductImage);
export default router;
