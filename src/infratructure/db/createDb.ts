// const mongoose = require('mongoose');
import userController from "../../controller/userController";
import publicController from "../../controller/publicController";
import postController from "../../controller/postController";
import { UserModel } from "./models/userModel";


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
            password: "123Qwerty",
            isAdmin: true
        },
        {
            login: 'admin02@test.com',
            password: "123Qwerty",
            isAdmin: true
        },
        {
            login: 'user01@test.com',
            password: "123Qwerty",
            isAdmin: false
        },
        {
            login: 'user02@test.com',
            password: "123Qwerty",
            isAdmin: false
        },
    ];

    for (const user of users) {
        await userController.createUser(user.login, user.password, user.isAdmin);
    }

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

    for (const publicRecord of publics) {
        const user01 = await userController.getUserByLogin('user01@test.com');
        const user02 = await userController.getUserByLogin('user02@test.com');

        const newPublic = await publicController.createPublic(
            publicRecord.title,
            publicRecord.description
        );

        await postController.createPost(
            `I love ${publicRecord.title}`,
            `${publicRecord.title} is my life`,
            user01._id,
            newPublic._id
        );

        await postController.createPost(
            `I hate ${publicRecord.title}`,
            `${publicRecord.title} should destroyed`,
            user02._id,
            newPublic._id
        );
    }

    console.log('Database created successfully');
};

export { createDatabase };