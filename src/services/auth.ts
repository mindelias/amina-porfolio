import apiClient from "@/lib/http/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import { ApiResponse, LoginCredentials, PasswordResetPayload } from "@/lib/types/auth.types";
 
export const authAPI = {
     sendVerificationCode: async (payload: { email: string; meterNumber: string }) => {
    const response = await apiClient.post(API_ENDPOINTS.SEND_CODE, payload);

    return response;
  },

  verifyCode: async (payload: { otp: string; email: string }) => {
    const response = await apiClient.post(API_ENDPOINTS.VERIFY_CODE, payload);

    return response;
  },

  login: async (payload: LoginCredentials) => {
    const response = await apiClient.post(API_ENDPOINTS.LOGIN, payload);
    return response;
  },

  loginWithMFA: async (payload: { meterNumber: string; code: string }) => {
    const response = await apiClient.post(API_ENDPOINTS.CONFIRM_2FA, payload);
    return response;
  },

  registerUser: async (userData: FormData) => {
    const response = await apiClient.post(API_ENDPOINTS.REGISTER, userData);
    return response;
  },

  forgotPassword: async (email: string) => {
    const response = await apiClient.get(API_ENDPOINTS.FORGOT_PASSWORD, {
      params: {
        email,
      },
    })
    return response;
  },

  resetPassword: async (payload : PasswordResetPayload) => {
    const response = await apiClient.post(API_ENDPOINTS.RESET_PASSWORD, payload);
    return response;
  },

  resendVerificationCode: async (email: string): Promise<ApiResponse> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      success: true,
      message: "Verification code resent successfully",
    };
  },

   
};
