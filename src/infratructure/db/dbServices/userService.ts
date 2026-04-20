import { UserModel } from "../models/userModel"

const getCount = async () => {
    try {
        return await UserModel.estimatedDocumentCount()

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getUser = async (userId: string) => {
    try {
        return await UserModel.findById(userId)

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getAllUsers = async () => {
    try {
        return await UserModel.find()

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getUserByLogin = async (login: string) => {
    try {
        return await UserModel.findOne({ login: login })

    } catch (error) {
        console.log(error);
        throw error;
    }
}


const createUser = async (login: string, password: string, isAdmin: boolean) => {
    try {
        return await UserModel.create({
            login,
            password,
            isAdmin
        })

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const updateUser = async (
    userId: string,
    login?: string,
    password?: string,
    isAdmin?: boolean,
    lastPostAt?: Date,
    lastCommentAt?: Date) => {
    try {
        const user = await UserModel.findById(userId)
        if (!user) throw new Error("User not found");
        user.login = login;
        user.password = password;
        user.isAdmin = isAdmin;
        user.lastPostAt = lastPostAt;
        user.lastCommentAt = lastCommentAt;
        return await user.save();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const deleteUser = async (userId: string) => {
    try {
        const user = await UserModel.findById(userId);
        // const user = await 
        if (!user) throw new Error('User not found');
        await user.deleteOne();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

export default { getUser, getAllUsers, getUserByLogin, createUser, updateUser, deleteUser, getCount }