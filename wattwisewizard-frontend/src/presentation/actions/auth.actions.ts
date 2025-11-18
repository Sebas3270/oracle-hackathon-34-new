import { axiosInstance } from "../../config/const"
import type { User } from "../../domain/interfaces/User";

export const loginAction = async (email: string, password: string) => {
    const response = await axiosInstance.post<User>('/auth/login', {email, password});
    return response.data;
}

export const registerAction = async (firstName: string, lastName: string, email: string, password: string) => {
    const response = await axiosInstance.post<User>('/auth/register', {firstName, lastName, email, password});
    console.log(JSON.stringify(response));
    return response.data;
}