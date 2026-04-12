const User = require("../domain/user")

exports.getUser = async (userId: 'UUID') => {
    return await User.find({ userId })
}

exports.createUser = async (login: string, password: string, isAdmin: boolean) => {
    return await User.create({
        login,
        password,
        isAdmin
    })
}

exports.updateUser = async (userId: 'UUID', login: string, password: string, isAdmin: boolean) => {
    const user = await User.findById(userId)
    if (!user) throw new Error("User not found");
    user.login = login;
    user.password = password;
    user.isAdmin = isAdmin;
    return await user.save();
}

exports.deleteUser = async (userId: 'UUID') => {
    const user = await User.findById(userId);
    // const user = await 
    if (!user) throw new Error('User not found');
    await user.deleteOne();
}