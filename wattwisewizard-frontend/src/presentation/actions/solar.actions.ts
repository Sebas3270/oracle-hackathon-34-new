import { axiosInstance } from "../../config/const";
import type { SolarReponse } from "../../domain/interfaces/SolarResponse";

export const getAddressesByUserAction = async (userId: number) => {
    const response = await axiosInstance.get<SolarReponse[]>('/auth/get-user-addresses/' + userId);
    return response.data;
}

export const getAddressesByIdAction = async (id: number) => {
    const response = await axiosInstance.get<SolarReponse>('/solar/get-address/' + id);
    return response.data;
}

export const createAddressAction = async (address: string, kwHour: string, ceilingArea: string, userId: number) => {
    const response = await axiosInstance.post<SolarReponse>('/solar/estimate', {
        address,
        kwHour,
        ceilingArea,
        ceilingType: "METERS",
        userId: userId.toString()
    });
    return response.data;
}