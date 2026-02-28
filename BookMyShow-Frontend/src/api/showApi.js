import axiosInstance from "../utils/axiosConfig";

export const getShowsByMovie = (movieId) => axiosInstance.get(`/show/movie/${movieId}`);
export const getSeatStatus = (showId) => axiosInstance.get(`/show/show-seat-status/${showId}`);
export const createShow = (data) => axiosInstance.post("/show/register", data);
export const createPriceMapping = (data) => axiosInstance.post("/show/create-price-mapping", data);
export const bookSeat = (userId, showId, data) => axiosInstance.post(`/show/book-seat/${userId}/${showId}`, data);
