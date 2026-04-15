import { UserModel } from "../models/userModel"

const getUser = async (userId: 'UUID') => {
    return await UserModel.findById({ userId })
}

const getAllUsers = async () => {
    return await UserModel.find()
}

const getUserByLogin = async (login: string) => {
    return await UserModel.findOne({ login })
}


const createUser = async (login: string, password: string, isAdmin: boolean) => {
    return await UserModel.create({
        login,
        password,
        isAdmin
    })
}

const updateUser = async (userId: 'UUID', login: string, password: string, isAdmin: boolean) => {
    const user = await UserModel.findById(userId)
    if (!user) throw new Error("User not found");
    user.login = login;
    user.password = password;
    user.isAdmin = isAdmin;
    return await user.save();
}

const deleteUser = async (userId: 'UUID') => {
    const user = await UserModel.findById(userId);
    // const user = await 
    if (!user) throw new Error('User not found');
    await user.deleteOne();
}

export default { getUser, getAllUsers, getUserByLogin, createUser, updateUser, deleteUser }