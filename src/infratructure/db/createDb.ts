// const mongoose = require('mongoose');
import bcrypt from 'bcrypt';
import { createUser } from "../dbServices/userService"
import { createPublic } from "../dbServices/publicService";
import { UserModel } from "../domain/user"


const createDatabase = async () => {
    console.log('Checking database...');
    const userCount = await UserModel.countDocuments();
    if (userCount > 0) {
        console.log('Database already exists');
        return;
    }
    console.log('Creating database...');

    const users = [
        {
            login: 'admin01@test.com',
            password: await bcrypt.hash('123456', 10),
            isAdmin: true
        },
        {
            login: 'admin02@test.com',
            password: await bcrypt.hash('123456', 10),
            isAdmin: true
        },
        {
            login: 'user01@test.com',
            password: await bcrypt.hash('123456', 10),
            isAdmin: false
        },
        {
            login: 'user02@test.com',
            password: await bcrypt.hash('123456', 10),
            isAdmin: false
        },
    ];

    users.forEach(async (user) => {
        await createUser(user.login, user.password, user.isAdmin);
    });

    const publics = [
        {
            title: "Auto",
            description: "All about auto"
        },
        {
            title: "Books",
            description: "All about books"
        },
        {
            title: "Movies",
            description: "All about movies"
        },
        {
            title: "Games",
            description: "All about games"
        },
        {
            title: "News",
            description: "Freshest news"
        },
    ];

    publics.forEach(async (publicRecord) => {
        await createPublic(publicRecord.title, publicRecord.description);
    });

    console.log('Database created successfully');
};

export { createDatabase };