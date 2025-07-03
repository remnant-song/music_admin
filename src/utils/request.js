//对axios的二次封装
import axios from "axios";

const requests = axios.create({
  baseURL: process.env.VUE_APP_BASE_URL,
  timeout: 5000,
});

// 请求拦截器
requests.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = token; // 只设置Authorization字段，避免覆盖整个headers对象
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
requests.interceptors.response.use(
  (response) => {
    // 这里返回后端的完整data数据，方便调用处根据业务code判断
    return response.data;
  },
  (error) => {
    // 可能是网络错误、超时等
    console.error("请求出错:", error.response || error.message || error);
    return Promise.reject(error);
  }
);

export default requests;
