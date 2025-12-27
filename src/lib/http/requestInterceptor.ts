import { InternalAxiosRequestConfig } from "axios";
import { getSavedState } from "../../utils/localStorage";
import { STORAGE_KEYS } from "../../utils/constants/constants";

export const requestInteceptor = (config: InternalAxiosRequestConfig) => {
  const savedState = getSavedState(STORAGE_KEYS.USER_DATA);
  const access_token = savedState?.token;

  if (access_token) {
    config.headers.Authorization = `Bearer ${access_token}`;
  }

  if (process.env.NODE_ENV === "development") {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
  }

  return config;
};
