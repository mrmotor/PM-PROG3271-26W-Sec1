import { error } from "node:console";
import userService from "../infratructure/db/dbServices/userService"
import { hash } from "bcrypt";

const saltRounds = 10;

const getUser = async (userId: string) => {
    return await userService.getUser(userId);
}

const getAllUsers = async () => {
    return await userService.getAllUsers();
}

const getUserByLogin = async (login: string) => {
    return await userService.getUserByLogin(login);
}

const createUser = async (login: string, password: string, isAdmin: boolean) => {
    try {
        var user = await getUserByLogin(login);
        if (user) throw new Error("User already exists")
        if (login.length < 5 || login.length > 20) throw new Error("Login is too short or too long");
        if (password.length < 8 || password.length > 64) throw new Error("Password is too short or too long");
        const hashedPassword = await hash(password, saltRounds);
        return await userService.createUser(login, hashedPassword, isAdmin);
    } catch (error) {
        console.error("Internal error: ", error)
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
    return await userService.updateUser(userId, login, password, isAdmin, lastPostAt, lastCommentAt);
}

const deleteUser = async (userId: string) => {
    return await userService.deleteUser(userId);
}



export default { getUser, getAllUsers, getUserByLogin, createUser, updateUser, deleteUser }