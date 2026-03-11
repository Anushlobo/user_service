import { z } from "zod";
export const userSchema = z.object({
    userid: z.string(),
    name: z.string(),
    email: z.email(),
    password: z.string(),
});
export const loginSchema = z.object({
    email: z.email(),
    password: z.string(),
});
export const signupSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
    confirmPassword: z
        .string()
        .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
    }),
});
