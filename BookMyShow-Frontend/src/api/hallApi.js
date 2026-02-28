import axiosInstance from "../utils/axiosConfig";

export const getAllHalls = () => axiosInstance.get("/hall/all");
export const getHallsByTheater = (theaterId) => axiosInstance.get(`/hall/theater/${theaterId}`);
export const createHall = (data) => axiosInstance.post("/hall/register", data);
export const createHallMappings = (data) => axiosInstance.post("/hall/create-mappings", data);
