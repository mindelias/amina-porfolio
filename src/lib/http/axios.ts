import axios, { AxiosResponse, AxiosError, InternalAxiosRequestConfig } from "axios";
 import { requestInteceptor } from "./requestInterceptor";
import { responseErr, responseInterceptor } from "./responseInterceptor";
import { API_ENDPOINTS } from "../constants";
declare global {
  interface Window {
     
    env: {
      appUrl: string;
      RemitaWidgetUrl?: string;
    }
  }
}

// Create axios instance
const apiClient = axios.create({
  baseURL: process.env.NODE_ENV === "development" ?  API_ENDPOINTS.BASE_URL : `${window.env.appUrl}`,
  timeout:  API_ENDPOINTS.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) =>  requestInteceptor(config),
  (error: AxiosError) => {
    console.error("❌ Request Error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) =>  responseInterceptor(response),
  (error: AxiosError) =>  responseErr(error, apiClient, '')
);

export default apiClient;
