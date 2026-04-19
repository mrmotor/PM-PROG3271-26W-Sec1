import userService from "../infratructure/db/dbServices/userService"
import { hash } from "bcrypt";

const saltRounds = 10;

const getUser = async (userId: string) => {
    try {
        return await userService.getUser(userId);

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getAllUsers = async () => {
    try {
        return await userService.getAllUsers();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getUserByLogin = async (login: string) => {
    try {
        return await userService.getUserByLogin(login);

    } catch (error) {
        console.log(error);
        throw error;
    }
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
        return await userService.updateUser(userId, login, password, isAdmin, lastPostAt, lastCommentAt);

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const deleteUser = async (userId: string) => {
    try {
        return await userService.deleteUser(userId);

    } catch (error) {
        console.log(error);
        throw error;
    }
}



export default { getUser, getAllUsers, getUserByLogin, createUser, updateUser, deleteUser }