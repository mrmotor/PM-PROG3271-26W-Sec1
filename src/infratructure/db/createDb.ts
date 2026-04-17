// const mongoose = require('mongoose');
import userController from "../../controller/userController";
import publicController from "../../controller/publicController";


const createDatabase = async () => {
    console.log('Checking database...');
    // const userCount = await UserModel.countDocuments();
    // if (userCount > 0) {
    //     console.log('Database already exists');
    //     return;
    // }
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

    users.forEach(async (user) => {
        await userController.createUser(user.login, user.password, user.isAdmin);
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
        await publicController.createPublic(publicRecord.title, publicRecord.description);
    });

    console.log('Database created successfully');
};

export { createDatabase };