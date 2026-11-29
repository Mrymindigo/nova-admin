import { axiosInstance } from '../api/axiosInstance';
import type { NewUser, User } from '../../types/user';

interface CreateUserResponse {
    id: number;
}

export const getUsers = async (): Promise<User[]> => {
    const { data } = await axiosInstance.get<User[]>('/users');
    return data;
};

export const createUser = async (payload: NewUser): Promise<User> => {
    const { data } = await axiosInstance.post<CreateUserResponse>('/users', {
        email: payload.email,
        username: payload.username,
        password: payload.password,
        name: { firstname: payload.firstname, lastname: payload.lastname },
        phone: payload.phone,
    });

    
    return {
        id: data.id,
        email: payload.email,
        username: payload.username,
        name: { firstname: payload.firstname, lastname: payload.lastname },
        phone: payload.phone,
    };
};