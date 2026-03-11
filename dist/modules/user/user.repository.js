import UserModel from "./user.model.js";
export const userRepository = {
    createUser: (userData) => {
        return UserModel.create(userData);
    },
    findUserByEmail: (email) => {
        return UserModel.findOne({ email });
    },
    findUserById: (id) => {
        return UserModel.findOne({ userid: id });
    },
    updateUser: (id, userData) => {
        return UserModel.findOneAndUpdate({ userid: id }, userData, { new: true });
    },
    deleteUser: (id) => {
        return UserModel.findOneAndDelete({ userid: id });
    },
    getAllUsers: () => {
        return UserModel.find();
    },
};
