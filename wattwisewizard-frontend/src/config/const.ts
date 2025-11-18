import axios from "axios";

export const MAIN_BACKEND_URL='http://localhost:8080'

export const axiosInstance = axios.create({
  baseURL: MAIN_BACKEND_URL
});