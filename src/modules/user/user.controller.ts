import { loginSchema, signupSchema } from "./user.schema.js"
import { Request, Response } from "express";
import { userService } from "./user.service.js";



export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body
        const validate = loginSchema.parse({ email, password })
        const user = await userService.login(validate.email, validate.password);
        res.status(200).json({ sucess: true, data: user });
    } catch (error: any) {
        res.status(400).json({ success: false, error: error.message });
    }
}
export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password, confirmPassword } = req.body
        const validate = signupSchema.parse({
            name,
            email,
            password,
            confirmPassword
        })
        const user = await userService.register(validate);
        res.status(201).json({ success: true, data: user });
    } catch (error: any) {
        res.status(400).json({ success: false, error});
    }
}