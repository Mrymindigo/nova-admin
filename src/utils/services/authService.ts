import { axiosInstance } from '../api/axiosInstance';
import { AUTH_LOGIN_PATH } from '../constants/api';
import type { LoginPayload, LoginResponse } from '../../types/auth';

export const login = async (payload: LoginPayload): Promise<string> => {
    const { data } = await axiosInstance.post<LoginResponse>(AUTH_LOGIN_PATH, payload);
    return data.token;
};