import axiosInstance from "../utils/axiosConfig";

export const getAllMovies = () => axiosInstance.get("/movie/all");
export const getMovieById = (movieId) => axiosInstance.get(`/movie/${movieId}`);
export const createMovie = (data) => axiosInstance.post("/movie/register", data);
