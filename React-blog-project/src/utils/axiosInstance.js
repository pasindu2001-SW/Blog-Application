import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:8000/api/v1",
});

axiosInstance.interceptors.request.use((req) => {
     const stringifyBlogData = window.localStorage.getItem("blogData");
     if (stringifyBlogData) {
         const blogData = JSON.parse(stringifyBlogData);
         req.headers.Authorization = `Bearer ${blogData.token}`;
     }
     return req;
});

export default axiosInstance;