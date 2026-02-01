import apiClient from "@/lib/http/axios";
import { API_ENDPOINTS } from "@/lib/constants";
 
export const authAPI = {
     sendVerificationCode: async (payload: { email: string; meterNumber: string }) => {
    const response = await apiClient.post(API_ENDPOINTS.SEND_CODE, payload);

    return response;
  },

   
   
};
