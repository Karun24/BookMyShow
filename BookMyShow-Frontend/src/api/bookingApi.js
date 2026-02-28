import axiosInstance from "../utils/axiosConfig";

export const getSeatStatus = (showId) => {
  return axiosInstance.get(`/show/show-seat-status/${showId}`);
};

export const bookSeat = (userId, showId, data) => {
  return axiosInstance.post(`/show/book-seat/${userId}/${showId}`, data);
};
