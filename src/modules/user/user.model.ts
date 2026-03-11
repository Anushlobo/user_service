import mongoose from "mongoose";
import { $ZodNumber } from "zod/v4/core";
const userSchema = new mongoose.Schema({
    userid:{
        type:String,
        required:true,
        unique:true
    },
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true,
    }
}, { timestamps: true },
);
const UserModel = mongoose.model("user", userSchema);

export default UserModel;
