import axios from "axios";

const baseURL = process.env.REACT_APP_API_URL || "http://localhost:8080/api/v1";

const axiosInstance = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
