import userService from "../infratructure/db/dbServices/userService"
import { hash } from "bcrypt";

const saltRounds = 10;

const getUser = async (userId: string) => {
    return await userService.getUser(userId);
}

const getAllUsers = async (userId: string) => {
    return await userService.getAllUsers();
}

const getUserByLogin = async (login: string) => {
    return await userService.getUserByLogin(login);
}

const createUser = async (login: string, password: string, isAdmin: boolean) => {
    try {
        if (login.length > 20) throw new Error("Login too long");
        if (password.length < 8) throw new Error("Password too short");
        const hashedPassword = await hash(password, saltRounds);
        return await userService.createUser(login, hashedPassword, isAdmin);
    } catch (error) {
        //TODO
    }
}

const updateUser = async (userId: string) => {
    return await userService.getUser(userId);
}

const deleteUser = async (userId: string) => {
    return await userService.getUser(userId);
}



export default { getUser, getAllUsers, getUserByLogin, createUser, updateUser, deleteUser }