
import bcrypt from "bcryptjs";
import { userRepository } from "./user.repository.js";
import { SignupSchema } from "./user.schema.js";
import { v4 as uuid} from "uuid";
import { env } from "../../config/env.js";
import jwt  from "jsonwebtoken";
//import { getUserById } from "./user.controller.js";
//import { id } from "zod/locales";

export const userService = {
    register : (userData: SignupSchema) => {
        const { name, email, password } = userData;
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);
        return userRepository.createUser({name, email, password: hashedPassword, userid:uuid()});
    },
    login : async (email: string, password: string) =>{
    const user = await userRepository.findUserByEmail(email);
    if (!user) {
        throw new Error("User not found");
    }
    if (!bcrypt.compareSync(password, user.password)) {
        throw new Error("Invalid password");
    }
    const token=jwt.sign({sub:user.userid},env.JWT_SECRET,{expiresIn:60*5});
    return {email:user.email,name:user.name,access_token:token};
},
getUserById : (id : string) => {

},



};