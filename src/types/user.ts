export interface User {
    id: number;
    email: string;
    username: string;
    name: {
        firstname: string;
        lastname: string;
    };
    phone: string;
}

export interface NewUser {
    firstname: string;
    lastname: string;
    username: string;
    email: string;
    password: string;
    phone: string;
}

export type UserFormValues = NewUser;

export interface UserTableProps {
    users: User[];
}