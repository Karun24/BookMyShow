import axiosInstance from "../utils/axiosConfig";

export const getAllTheaters = () => axiosInstance.get("/theater/all");
export const createTheater = (data) => axiosInstance.post("/theater/register", data);
