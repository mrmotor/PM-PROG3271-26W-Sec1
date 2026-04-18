import { UserModel } from "../models/userModel"

const getUser = async (userId: string) => {
    return await UserModel.findById(userId)
}

const getAllUsers = async () => {
    return await UserModel.find()
}

const getUserByLogin = async (login: string) => {
    return await UserModel.findOne({ login: login })
}


const createUser = async (login: string, password: string, isAdmin: boolean) => {
    return await UserModel.create({
        login,
        password,
        isAdmin
    })
}

const updateUser = async (
    userId: string,
    login?: string,
    password?: string,
    isAdmin?: boolean,
    lastPostAt?: Date,
    lastCommentAt?: Date) => {
    const user = await UserModel.findById(userId)
    if (!user) throw new Error("User not found");
    user.login = login;
    user.password = password;
    user.isAdmin = isAdmin;
    user.lastPostAt = lastPostAt;
    user.lastCommentAt = lastCommentAt;
    return await user.save();
}

const deleteUser = async (userId: string) => {
    const user = await UserModel.findById(userId);
    // const user = await 
    if (!user) throw new Error('User not found');
    await user.deleteOne();
}

export default { getUser, getAllUsers, getUserByLogin, createUser, updateUser, deleteUser }