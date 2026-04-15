export class User {
    login: string;
    password?: string;
    isAdmin?: boolean;
    lastPostAt?: Date;
    lastCommentAt?: Date;
    constructor(login: string, password: string, isAdmin: boolean) {
        this.login = login;
        this.password = password;
        this.isAdmin = isAdmin;
    }
}
