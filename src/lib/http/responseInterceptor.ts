import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios'
import qs from 'qs'
import {  saveLocalState } from '../../utils/localStorage'
import { useAuthStore } from '../../store/authStore';

 

interface ApiError {
  message: string;
  status?: number;
  data?: any;
  isApiError?:  boolean;
}

export const responseInterceptor = (response: AxiosResponse<any, any>) => {
    return response
}

export const responseErr = (
    error: AxiosError,
    instance: AxiosInstance,
    url: string
) => {
    const { response, request, message } = error;
    
        if (response) {
          // Server responded with error status
          const { status, data } = response;
          console.error(`❌ API Error ${status}:`, data);
    
          let errorMessage = `Request failed with status ${status}`;
    
          switch (status) {
            case 400:
              errorMessage = "Invalid request. Please check your input.";
              break;
            case 401:
              window.location.hash = "#/auth";
              useAuthStore.getState().logout();
              errorMessage = "Authentication required.";
              break;
            case 403:
              errorMessage = "Access forbidden.";
              break;
            case 404:
              errorMessage = "Resource not found.";
              break;
            case 429:
              errorMessage = "Too many requests. Please try again later.";
              break;
            case 500:
            case 502:
            case 503:
            case 504:
              errorMessage = "Server error. Please try again later.";
              break;
          }
    
          // Return a rejected promise with structured error
          const apiError: ApiError = {
            message: errorMessage,
            status,
            data, // Preserve the original response data
            isApiError: true,
          };
          
          return Promise.reject(apiError);
        } else if (request) {
          // Network error
          console.error("❌ Network Error:", request);
          const apiError: ApiError = {
            message: "Network error. Please check your connection.",
            isApiError: true,
          };
          return Promise.reject(apiError);
        } else {
          // Request setup error
          console.error("❌ Request Setup Error:", message);
          const apiError: ApiError = {
            message: "Request failed to send.",
            isApiError: true,
          };
          return Promise.reject(apiError);
        }
}

export async function getToken(refreshToken: string, url: string) {
    const config = {}
    const data = {
        refreshToken,
    }
    const result = await axios.post(`${url}` || '', qs.stringify(data), config)
    await saveLocalState('EMSUser', result?.data?.token)
    return result?.data?.token
}
