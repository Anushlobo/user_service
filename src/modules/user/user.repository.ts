import UserModel from "./user.model.js";
import { UserSchema, userSchema } from "./user.schema.js";

export const userRepository = {
    createUser: (userData: UserSchema) => {
       
        return UserModel.create(userData);
    },
    findUserByEmail: (email:string) => {
        return UserModel.findOne({email});
    },
    findUserById: (id: string) => {
        return UserModel.findOne({ userid: id });
    },
    updateUser: (id: string, userData: Omit<UserSchema,"userid">) => {
        return UserModel.findOneAndUpdate({ userid: id }, userData,{new:true});
    },
    deleteUser: (id: string) => {
        return UserModel.findOneAndDelete({ userid: id });
    },
    getAllUsers:()=>{
        return UserModel.find();

    },

};

